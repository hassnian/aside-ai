"use client";

import type { NoteWithNodes } from "@some-agent/shared";
import Editor from "./Editor";

type NoteWorkspaceProps = {
  note: NoteWithNodes;
};

export default function NoteWorkspace({ note }: NoteWorkspaceProps) {
  return (
    <div>
      <p>id is {note.id}</p>
      <Editor name={note.name} nodes={note.nodes} />
    </div>
  );
}
