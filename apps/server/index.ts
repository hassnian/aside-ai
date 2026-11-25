import express, { NextFunction, Request, Response } from "express"
import documents from "./routes/document.js"
import { AppError } from "./errors/AppError.js"

const app = express()
const port = 4000

app.use('/api/documents', documents)

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message })
  }

  console.error(error)
  return res.status(500).json({ message: 'Internal error'})
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`)
})
