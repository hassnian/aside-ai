import { DbForeignKeyViolationError } from "../errors/DbForeignKeyViolationError.js"
import { NotFoundError } from "../errors/NotFoundError.js"
import type { DocumentRepository } from "../repositories/documentRepository.js"
import type { UpdateDocument } from "../schemas/document.js"
import type { Document } from "../types/models.js"

export default class DocumentService {
	constructor(private documentRepository: DocumentRepository) {}

	async create(params: Pick<Document, "user_id">) {
		try {
			const document = await this.documentRepository.insert(params)

			if (!document) {
				throw new NotFoundError("User")
			}

			return {
				id: document.id,
			}
		} catch (error) {
			if (error instanceof DbForeignKeyViolationError) {
				throw new NotFoundError("User")
			}

			throw error
		}
	}

	async update(id: string, data: UpdateDocument) {
		return this.documentRepository.update(id, data)
	}
}
