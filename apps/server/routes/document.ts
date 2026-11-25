import { Router, type Request, type Response } from "express"
import { db } from "../db/index.js"
import DocumentService from "../services/documentService.js"
import { DocumentRepository } from "../repositories/documentRepository.js"

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  const data = {
    user_id: 3
  } as const

  const documentRepository = new DocumentRepository(db)

  const documentService = new DocumentService(documentRepository)

  const document = await documentService.create(data)

  return res.status(201).json({
    data: {
      id: document.id
    },
  })
})

export default router
