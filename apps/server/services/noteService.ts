import { DbForeignKeyViolationError } from "../errors/DbForeignKeyViolationError.js"
import { NotFoundError } from "../errors/NotFoundError.js"
import type { NoteRepository } from "../repositories/noteRepository.js"
import type { UpdateNote } from "../schemas/note.js"
import type { Note } from "../types/models.js"

export default class NoteService {
	constructor(private noteRepository: NoteRepository) {}

	async create(params: Pick<Note, "user_id">) {
		try {
			const note = await this.noteRepository.insert(params)

			if (!note) {
				throw new NotFoundError("User")
			}

			return {
				id: note.id,
			}
		} catch (error) {
			if (error instanceof DbForeignKeyViolationError) {
				throw new NotFoundError("User")
			}

			throw error
		}
  }

 	async get(id: string) {
		return this.noteRepository.get(id)
	}

	async update(id: string, data: UpdateNote) {
		return this.noteRepository.update(id, data)
	}
}
