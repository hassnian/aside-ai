"use client"

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createNote as createNoteRequest } from "@/features/notes/api";

export default function Home() {
  const router = useRouter()


  const createNote = useMutation({
    mutationFn: async () => {
      const response = await createNoteRequest()

      router.push('/notes/' + response.id)
    },
  })

  return (
    <div>
      <button onClick={() => createNote.mutate()}>Create Note</button>
      <h1>hi form homepage</h1>
    </div>
  );
}
