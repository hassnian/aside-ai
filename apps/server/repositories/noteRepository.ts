import type { InsertNote, NoteRow, UpdateNote } from "@/types/models.js"
import { BaseRepository } from "@/repositories/baseRepository.js"

export class NoteRepository extends BaseRepository {
	async insert({ name, purpose, user_id }: InsertNote) {
		const response = await this.queryOne<NoteRow>(
			`INSERT INTO notes (name, purpose, user_id) VALUES  ($1, $2, $3) RETURNING name, purpose, user_id, id`,
			[name, purpose, user_id],
		)

		return response
	}

	update(id: string, { name, purpose }: UpdateNote) {
		return this.queryOne<NoteRow>(
			"UPDATE notes SET name = $1, purpose = $2 WHERE id = $3 RETURNING name, purpose, user_id, id",
			[name, purpose, id],
		)
  }

  get(id: string) {
    return this.queryOne<NoteRow>('SELECT id, name, purpose, user_id FROM notes WHERE id = $1', [id])
  }

  async existForUser(noteId: string, userId: number) {
    const { exists } = await this.queryOne<{ exists: boolean }>('SELECT EXISTS (SELECT 1 FROM notes WHERE id = $1 AND user_id = $2) as exists', [noteId, userId])
    return exists
  }

}
