import * as z from "zod/mini"

export const updateNoteSchema = z.object({
	name: z.nullable(z.string()),
	purpose: z.nullable(z.string()),
})

export const createNoteSchema = z.object({})

export const createNoteNodeSchema = z.object({
	id: z.uuid(),
	content: z.string(),
})

export type UpdateNote = z.infer<typeof updateNoteSchema>
export type CreateNote = z.infer<typeof createNoteSchema>
export type CreateNoteNode = z.infer<typeof createNoteNodeSchema>
