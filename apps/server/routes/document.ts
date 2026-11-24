import { Router, type Request, type Response } from "express"
import { db } from "../db/index.js"
import DocumentService from "../services/documentService.js"
import { DocumentRepository } from "../repositories/documentRepository.js"

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  try {
    const data = {
      user_id: 1
    } as const

    const docuemntRepository = new DocumentRepository(db)

    const docuemntService = new DocumentService(docuemntRepository)

    const docuemnt = await docuemntService.create(data)

    console.log(docuemnt)

    return res.status(201).json({
      data: {
        id: docuemnt.id
      },
    })
  } catch (error) {
    console.log(error)
    return res.status(400).json({ message: 'Somehting went wrong' })
  }
})

export default router
