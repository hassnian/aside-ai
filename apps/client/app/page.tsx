"use client"

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()


  const createNote = useMutation({
    mutationFn: async () => {
      const { data: response } = await (await fetch('http://localhost:4000/api/notes', { method: 'POST' })).json()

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
