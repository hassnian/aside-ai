import type { ApiResponse } from "./api.js";

export type Note = {
  id: string;
  name: string | null;
  purpose: string | null;
  user_id: number;
};

export type NoteNode = {
  id: string;
  content: string;
  note_id: string;
  version: number;
};

export type NoteWithNodes = Note & {
  nodes: NoteNode[];
};

export type CreateNoteResponse = ApiResponse<Pick<Note, "id">>;
export type GetNoteResponse = ApiResponse<NoteWithNodes>;
export type UpdateNoteResponse = ApiResponse<Note>;
export type CreateNoteNodeResponse = ApiResponse<NoteNode>;
