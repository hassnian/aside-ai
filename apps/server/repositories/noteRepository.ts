import type { UpdateNote } from "../schemas/note.js"
import type { Note } from "../types/models.js"
import { BaseRepository } from "./baseRepository.js"

export class NoteRepository extends BaseRepository {
	async insert({ name, purpose, user_id }: Omit<Note, "id">) {
		const response = await this.queryOne<Note>(
			`INSERT INTO notes (name, purpose, user_id) VALUES  ($1, $2, $3) RETURNING name, purpose, user_id, id`,
			[name, purpose, user_id],
		)

		return response
	}

	update(id: string, { name, purpose }: UpdateNote) {
		return this.queryOne<Note>(
			"UPDATE notes SET name = $1, purpose = $2 WHERE id = $3 RETURNING name, purpose, user_id, id",
			[name, purpose, id],
		)
  }

  get(id: string) {
    return this.queryOne('SELECT id, name, purpose, user_id FROM notes WHERE id = $1', [id])
  }

}
