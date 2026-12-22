import { AppError } from "@/errors/AppError.js"

export class BadRequestError extends AppError {
	constructor(message = "Bad request") {
		super(message, 400)
	}
}
