"use client";

import type { NoteWithNodes } from "@some-agent/shared";
import Editor, { OnEditorUpdate } from "./Editor";
import { useMutation } from "@tanstack/react-query";
import { debounce } from "@/lib/utils";

type NoteWorkspaceProps = {
  note: NoteWithNodes;
};

export default function NoteWorkspace({ note }: NoteWorkspaceProps) {
//
//   const mutation = useMutation({
//     mutationFn: (newTodo) => {
//       return
//     },
//   })

  const onUpdate: OnEditorUpdate = debounce((nodes) => {
    console.log(nodes)
  }, 500)

  return (
    <div>
      <Editor name={note.name} nodes={note.nodes} onUpdate={onUpdate}/>
    </div>
  );
}
