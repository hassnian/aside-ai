import type { CreateNoteResponse, GetNoteResponse } from "@some-agent/shared";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_API_BASE_URL environment variable");
}

export async function createNote() {
  const { data: note }: CreateNoteResponse = await (
    await fetch(`${API_BASE_URL}/api/notes`, { method: "POST" })
  ).json();

  return note;
}

export async function getNote(id: string) {
  const response = await fetch(`${API_BASE_URL}/api/notes/${id}`);
  if (!response.ok) throw new Error("Not Found");

  const { data: note }: GetNoteResponse = await response.json();

  return note;
}

export async function createNoteNode(noteId: string, ) {
  const { data: note }: CreateNoteResponse = await (
    await fetch(`${API_BASE_URL}/api/notes/${noteId}/nodes`, { method: "POST" })
  ).json();

  return note;
}
