import { Pool } from "pg";
import { Document } from "../types/models.js";

export default class DocumentService {

  constructor(private  db: Pool) {}

  insert({ name, purpose, user_id }: Omit<Document, 'id'>) {
    return this.db.query(`INSERT INTO documents (name, purpose, user_id) VALUES  ('${name}','${purpose}' , '${user_id}')`)
  }
}
