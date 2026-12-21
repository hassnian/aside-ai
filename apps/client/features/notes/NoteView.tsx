import { useQuery } from "@tanstack/react-query"
import Editor from "./Editor"

type NoteViewPrams = {
  params: Promise<{ id: string }>
}

export default async function NoteView({ params }: NoteViewPrams) {
  const { id } = await params

  const response = await fetch('http://localhost:4000/api/notes/' + id)
  if (!response.ok) throw new Error('Not Found')

  const { data }: { data: { id: string }} = await response.json()

  console.log(data)

  return <div>

    <p>id is { data.id }</p>

    <Editor content="<h1>
            This is a very unique heading.
          </h1>
          <p>
            This is a unique paragraph. It’s so unique, it even has an ID attached to it.
          </p>
          <p>
            And this one, too.
          </p>" />


  </div>
}
