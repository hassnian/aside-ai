import { Router, type Request, type Response } from "express"
import { db } from "../db/index.js"
import DocumentService from "../services/documentService.js"

const router = Router()

router.post('/', async (req: Request, res: Response) => {

  try {
    const docuemntService = new DocumentService(db)

    const docuemnt = await docuemntService.insert({
      name: 'hello world',
      purpose: 'asd',
      user_id: 1
    })

    console.log(docuemnt)
  } catch {
    console.log('failed')
  }

  res.json({ hello: 'world' })
})

export default router
