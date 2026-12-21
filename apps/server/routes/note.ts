import { type Request, type Response, Router } from "express"
import * as z from "zod/mini"
import { db } from "../db/index.js"
import { BadRequestError } from "../errors/BadRequestError.js"
import { ValidationError } from "../errors/ValidationError.js"
import { NoteRepository } from "../repositories/noteRepository.js"
import { updateNoteSchema } from "../schemas/note.js"
import NoteService from "../services/noteService.js"

const router = Router()

router.post("/", async (_req: Request, res: Response) => {
	const data = {
		user_id: 3,
	} as const

	const noteRepository = new NoteRepository(db)

	const noteService = new NoteService(noteRepository)

	const note = await noteService.create(data)

	return res.status(201).json({
		data: {
			id: note.id,
		},
	})
})

const uuid = z.uuid()

router.get("/:id", async (req: Request, res: Response) => {
	const { data: noteId, success: isValidUUID } = z.safeParse(
		z.uuid(),
		req.params.id,
	)

	if (!isValidUUID) {
		throw new BadRequestError("Invalid note id")
	}

	const noteRepository = new NoteRepository(db)
	const noteService = new NoteService(noteRepository)

	const note = await noteService.get(noteId)

	return res.status(200).json({
		data: note,
	})
})

router.put("/:id", async (req: Request, res: Response) => {
	const { data, error, success } = updateNoteSchema.safeParse(req.body)

	if (!success) {
		throw new ValidationError(z.flattenError(error).fieldErrors)
	}

	const { data: noteId, success: isValidUUID } = z.safeParse(
		z.uuid(),
		req.params.id,
	)

	if (!isValidUUID) {
		throw new BadRequestError("Invalid note id")
	}

	const noteRepository = new NoteRepository(db)
	const noteService = new NoteService(noteRepository)

	const updated = await noteService.update(noteId, data)

	return res.status(201).json({
		data: updated,
	})
})

export default router
