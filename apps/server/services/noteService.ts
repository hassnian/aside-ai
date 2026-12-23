import { AppError } from "@/errors/AppError.js"
import { DbForeignKeyViolationError } from "@/errors/DbForeignKeyViolationError.js"
import { NotFoundError } from "@/errors/NotFoundError.js"
import { NoteNodeRepository } from "@/repositories/noteNodeRepository.js"
import type { NoteRepository } from "@/repositories/noteRepository.js"
import type { UpdateNote } from "@/schemas/note.js"
import type { InsertNote, InsertNoteNode, NoteNodeRow } from "@/types/models.js"
import { NoteWithNodes } from "@some-agent/shared"

export default class NoteService {
	constructor(private noteRepository: NoteRepository, private noteNodeRepository: NoteNodeRepository) {}

	async create(params: InsertNote) {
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

  async get(id: string): Promise<NoteWithNodes> {
    const [note, nodes] = await Promise.all([
      this.noteRepository.get(id),
      this.noteNodeRepository.getMany(id)
    ])

    return {
      ...note,
      nodes
		}
	}

	async update(id: string, data: UpdateNote) {
		return this.noteRepository.update(id, data)
  }

	async createNode(
		noteId: string,
		{ userId, ...data  }: Pick<InsertNoteNode, "id" | "content"> & { userId: number },
	): Promise<NoteNodeRow> {
    const allowed = await this.noteRepository.existForUser(noteId, userId)

    if (!allowed) {
      throw new NotFoundError('Note')
    }

    return this.noteNodeRepository.insert({ id: data.id, content: data.content, note_id: noteId })
	}
}
