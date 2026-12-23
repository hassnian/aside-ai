"use client";

import "./editor.scss";
import type { Note, NoteNode } from "@some-agent/shared";

import { Content, EditorContent, JSONContent, NodeType, useEditor } from "@tiptap/react";
import UniqueID from "@tiptap/extension-unique-id";
import { Placeholder } from "@tiptap/extensions";
import Document from "@tiptap/extension-document";
import StarterKit from "@tiptap/starter-kit";

const CustomDocument = Document.extend({
  content: "heading block+",
});

const extensions = [
  CustomDocument,
  StarterKit.configure({
    document: false,
    trailingNode: {
      node: "paragraph",
    },
  }),
  UniqueID.configure({
    types: ["heading", "paragraph"],
  }),
  Placeholder.configure({
    showOnlyCurrent: false,
    placeholder: ({ pos, editor }) => {
      if (pos === 0) return "Untitled";
      // Only show body placeholder when there's just the title + 1 empty paragraph
      if (editor.state.doc.childCount === 2) return "Write anything...";
      return "";
    },
  }),
];

export type OnEditorUpdate = (nodes: NodeType[]) => void

export default function Editor({
  name,
  nodes,
  onUpdate
}: {
  name: Note["name"];
  nodes: NoteNode[];
  onUpdate: OnEditorUpdate
}) {
  const content: Content = {
    type: "doc",
    content: [
      {
        type: "heading",
        attrs: { level: 1 },
        content: name ? ([{ type: 'text', text: name }]) : undefined
      },

      ...nodes.map((node) => ({
        type: "paragraph",
        attrs: { id: node.id },
        content: node.content ? ([{ type: 'text', text: node.content }]) : undefined
      })),
    ],
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions,
    content,
    onUpdate: ({ editor }) => {
      onUpdate(editor.getJSON().content)
    },
  });

  return (
    <>
      <EditorContent editor={editor} />
    </>
  );
}
