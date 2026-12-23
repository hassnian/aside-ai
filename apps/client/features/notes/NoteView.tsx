import { getNote } from "./api";
import NoteWorkspace from "./NoteWorkspace";

type NoteViewProps = {
  params: Promise<{ id: string }>;
};

export default async function NoteView({ params }: NoteViewProps) {
  const { id } = await params;

  const note = await getNote(id);

  return <NoteWorkspace note={note} />;
}
