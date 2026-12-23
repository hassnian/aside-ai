import { type Request, type Response, Router } from "express"
import * as z from "zod/mini"
import { db } from "@/db/index.js"
import { BadRequestError } from "@/errors/BadRequestError.js"
import { ValidationError } from "@/errors/ValidationError.js"
import { NoteRepository } from "@/repositories/noteRepository.js"
import NoteService from "@/services/noteService.js"
import { createNoteNodeSchema, updateNoteSchema } from "@some-agent/shared";
import type { CreateNoteNodeResponse, GetNoteResponse, UpdateNoteResponse } from "@some-agent/shared";
import { NoteNodeRepository } from "@/repositories/noteNodeRepository.js"

const router = Router()

const user_id = 3

router.post("/", async (_req: Request, res: Response) => {
	const noteService = new NoteService(new NoteRepository(db), new NoteNodeRepository(db))

	const note = await noteService.create({ user_id })

	return res.status(201).json({
		data: {
			id: note.id,
		},
	})
})

router.get("/:id", async (req: Request, res: Response) => {
	const { data: noteId, success: isValidUUID } = z.safeParse(
		z.uuid(),
		req.params.id,
	)

	if (!isValidUUID) {
		throw new BadRequestError("Invalid note id")
	}

	const noteService = new NoteService(new NoteRepository(db), new NoteNodeRepository(db))

  const note = await noteService.get(noteId)

  const response: GetNoteResponse = {
    data: note
  }

	return res.status(200).json(response)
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

	const noteService = new NoteService(new NoteRepository(db), new NoteNodeRepository(db))

  const updated = await noteService.update(noteId, data)

  const response: UpdateNoteResponse = {
		data: updated,
	}

	return res.status(201).json(response)
})

// NODES

router.post("/:id/note", async (req: Request, res: Response) => {
	const { data: noteId, success: isValidUUID } = z.safeParse(
		z.uuid(),
		req.params.id,
	)

	if (!isValidUUID) {
		throw new BadRequestError("Invalid note id")
	}

	const { data, error, success } = createNoteNodeSchema.safeParse(req.body)

	if (!success) {
		throw new ValidationError(z.flattenError(error).fieldErrors)
	}

	const noteService = new NoteService(new NoteRepository(db), new NoteNodeRepository(db))
	const node = await noteService.createNode(noteId, { ...data, userId: user_id })
	const response: CreateNoteNodeResponse = { data: node }

	return res.status(201).json(response)
})

export default router
