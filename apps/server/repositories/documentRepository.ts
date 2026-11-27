import type { UpdateDocument } from "../schemas/document.js"
import type { Document } from "../types/models.js"
import { BaseRepository } from "./baseRepository.js"

export class DocumentRepository extends BaseRepository {
	async insert({ name, purpose, user_id }: Omit<Document, "id">) {
		const response = await this.queryOne<Document>(
			`INSERT INTO documents (name, purpose, user_id) VALUES  ($1, $2, $3) RETURNING name, purpose, user_id, id`,
			[name, purpose, user_id],
		)

		return response
	}

	update(id: string, { name, purpose }: UpdateDocument) {
		return this.queryOne<Document>(
			"UPDATE documents SET name = $1, purpose = $2 WHERE id = $3 RETURNING name, purpose, user_id, id",
			[name, purpose, id],
		)
	}
}
