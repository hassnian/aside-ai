import type { GetNoteResponse } from "@some-agent/shared";
import NoteWorkspace from "./NoteWorkspace";

type NoteViewProps = {
  params: Promise<{ id: string }>;
};

export default async function NoteView({ params }: NoteViewProps) {
  const { id } = await params;

  const response = await fetch("http://localhost:4000/api/notes/" + id);
  if (!response.ok) throw new Error("Not Found");

  const { data: note }: GetNoteResponse = await response.json();

  return <NoteWorkspace note={note} />;
}
