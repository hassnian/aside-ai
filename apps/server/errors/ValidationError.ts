import { BadRequestError } from "@/errors/BadRequestError.js"

export class ValidationError extends BadRequestError {
	constructor(
		public errors: Record<string, string[] | undefined>,
		message = "Validation failed",
	) {
		super(message)
	}
}
