import * as z from "zod/mini";

export const createNoteSchema = z.object({});

export const updateNoteSchema = z.object({
  name: z.nullable(z.string()),
  purpose: z.nullable(z.string()),
});

export const createNoteNodeSchema = z.object({
  id: z.uuid(),
  content: z.string(),
});

export type CreateNoteInput = z.input<typeof createNoteSchema>;
export type CreateNote = z.output<typeof createNoteSchema>;
export type UpdateNoteInput = z.input<typeof updateNoteSchema>;
export type UpdateNote = z.output<typeof updateNoteSchema>;
export type CreateNoteNodeInput = z.input<typeof createNoteNodeSchema>;
export type CreateNoteNode = z.output<typeof createNoteNodeSchema>;
