import { Pool } from "pg"
import { Document } from "../types/models.js";
import { BaseRepository } from "./baseRepository.js";

export class DocumentRepository extends BaseRepository {
  async insert({ name, purpose, user_id }: Omit<Document, 'id'>) {
    try {
      const response = await this.queryOne<Document>(`INSERT INTO documents (name, purpose, user_id) VALUES  ($1, $2, $3) RETURNING name, purpose, user_id, id`, [
          name,
          purpose,
          user_id
      ])

      return response
    } catch (error) {
      throw error
    }
  }
}
