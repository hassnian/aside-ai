"use client";

import "./editor.scss";

import { EditorContent, useEditor } from "@tiptap/react";
import UniqueID from "@tiptap/extension-unique-id";
import { Placeholder } from "@tiptap/extensions";
import Document from "@tiptap/extension-document";
import StarterKit from "@tiptap/starter-kit";
import React from "react";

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

export default function Editor({ content = "" }: { content: string }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions,
    content,
    onUpdate: ({ editor }) => {
      console.log(editor.getJSON());
    },
  });

  return (
    <>
      <EditorContent editor={editor} />
    </>
  );
}
