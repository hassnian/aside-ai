# Bruno requests

Select the **Local** environment before sending requests.

Edit shared values in `environments/Local.yml`:

- `baseUrl`: server origin, initially `http://localhost:4000` (no trailing slash).
- `noteId`: the note used by Get Note, Update Note, and Create Note Node.
- `nodeId`: the client-generated UUID sent by Create Note Node.

Create Note automatically saves `response.data.id` to the selected environment's
`noteId` after a successful 201 response. Bruno 4 persists environment changes.
Failed requests do not replace the previous ID.

The initial IDs preserve the collection's previous values; they must exist in your
current database where applicable. You can set `noteId` manually to use an existing
note instead of creating one.

Use a new UUID for `nodeId` when testing creation of a different node, including
under a newly created note. Keep the same UUID when retrying the same creation.
Changing `noteId` does not generate a new `nodeId`.
