import express, {
	type NextFunction,
	type Request,
	type Response,
} from "express"
import { AppError } from "./errors/AppError.js"
import { ValidationError } from "./errors/ValidationError.js"
import documents from "./routes/document.js"

const app = express()
const port = 4000

app.use(express.json())

app.use("/api/documents", documents)

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
	if (error instanceof ValidationError) {
		return res
			.status(error.statusCode)
			.json({ message: error.message, errors: error.errors })
	}

	if (error instanceof AppError) {
		return res.status(error.statusCode).json({ message: error.message })
	}

	console.error(error)
	return res.status(500).json({ message: "Internal error" })
})

app.listen(port, () => {
	console.log(`Listening on port ${port}`)
})
