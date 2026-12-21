import NoteView from "@/features/notes/NoteView"
import { Suspense } from "react"

export const instant = false

export default function NotePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>loading here</p>}>
      <NoteView params={params} />
    </Suspense>
  )
}
