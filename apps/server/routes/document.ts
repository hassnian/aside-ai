import { type Request, type Response, Router } from "express"
import * as z from "zod/mini"
import { db } from "../db/index.js"
import { BadRequestError } from "../errors/BadRequestError.js"
import { ValidationError } from "../errors/ValidationError.js"
import { DocumentRepository } from "../repositories/documentRepository.js"
import { updateDocumentSchema } from "../schemas/document.js"
import DocumentService from "../services/documentService.js"

const router = Router()

router.post("/", async (_req: Request, res: Response) => {
	const data = {
		user_id: 3,
	} as const

	const documentRepository = new DocumentRepository(db)

	const documentService = new DocumentService(documentRepository)

	const document = await documentService.create(data)

	return res.status(201).json({
		data: {
			id: document.id,
		},
	})
})

router.put("/:id", async (req: Request, res: Response) => {
	const { data, error, success } = updateDocumentSchema.safeParse(req.body)

	if (!success) {
		throw new ValidationError(z.flattenError(error).fieldErrors)
	}

	const { data: documentId, success: isValidUUID } = z.safeParse(
		z.uuid(),
		req.params.id,
	)

	if (!isValidUUID) {
		throw new BadRequestError("Invalid document id")
	}

	const documentRepository = new DocumentRepository(db)
	const documentService = new DocumentService(documentRepository)

	const updated = await documentService.update(documentId, data)

	return res.status(201).json({
		data: updated,
	})
})

export default router
