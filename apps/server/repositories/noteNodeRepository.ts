import type { InsertNoteNode, NoteNodeRow, UpdateNoteNode } from "@/types/models.js"
import { BaseRepository } from "@/repositories/baseRepository.js"

export class NoteNodeRepository extends BaseRepository {
	async insert({ id, content, note_id }: InsertNoteNode) {
		const response = await this.queryOne<NoteNodeRow>(
			`INSERT INTO note_nodes (id, content, note_id) VALUES  ($1, $2, $3) RETURNING id, content, note_id, version`,
			[id, content, note_id],
		)

		return response
	}

	update(id: string, { content, node_version }: UpdateNoteNode) {
		return this.queryOne<NoteNodeRow>(
			"UPDATE note_nodes SET content = $1, version = $2 WHERE id = $3 RETURNING id, content, note_id, version",
			[content, node_version, id],
		)
  }

  get(id: string) {
    return this.queryOne<NoteNodeRow>('SELECT id, content, note_id, version FROM note_nodes WHERE id = $1', [id])
  }

  getMany(noteId: string) {
    return this.queryMany<NoteNodeRow>('SELECT id, content, note_id, version FROM note_nodes WHERE note_id = $1', [noteId])
  }

}
