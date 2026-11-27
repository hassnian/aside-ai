import * as z from "zod/mini"

export const updateDocumentSchema = z.object({
	name: z.nullable(z.string()),
	purpose: z.nullable(z.string()),
})

export const createDocumentSchema = z.object({})

export type UpdateDocument = z.infer<typeof updateDocumentSchema>
export type CreateDocument = z.infer<typeof createDocumentSchema>
