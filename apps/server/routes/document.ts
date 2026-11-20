import { Router, type Request, type Response } from "express"
import { db } from "../db/index.js"
import DocumentService from "../services/documentService.js"

const router = Router()

router.post('/', async (req: Request, res: Response) => {

  try {
    const data = {
      name: 'hello world',
      purpose: 'asd',
      user_id: 1
    } as const

    const docuemntService = new DocumentService(db)

    const docuemnt = await docuemntService.insert(data)

    return res.json({
      data,
      updated: Boolean(docuemnt.rowCount)
    })
  } catch {
    console.log('failed')
  }

  res.json({ hello: 'world' })
})

export default router
