import { Pool } from "pg";
import { Document } from "../types/models.js";

export default class DocumentService {

  constructor(private  db: Pool) {}

  async insert({ name, purpose, user_id }: Omit<Document, 'id'>) {
    try {
      const response =  await this.db.query(`INSERT INTO documents (name, purpose, user_id) VALUES  ($1, $2, $3) RETURNING name, purpose, user_id, id`, [
          name,
          purpose,
          user_id
      ])

      return {
        id: response.rows[0].id
      }
    } catch (error) {
      throw error
    }
  }
}
