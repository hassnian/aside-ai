# Shared HTTP contracts

The package exports response types and the create-note, update-note, and
node-creation request schemas/types. Database models and ownership checks stay
server-side.

## Build before consuming

The package exports compiled JavaScript (`dist/index.js`) and declarations
(`dist/index.d.ts`). Generated `dist/` output is ignored by Git.

After a fresh checkout/install, build this package before starting, building,
or typechecking either application:

```sh
pnpm --filter @some-agent/shared build
```

For example, to build and start the backend:

```sh
pnpm --filter @some-agent/shared build
pnpm --filter server build
pnpm --filter server start
```

During development, keep a separate terminal rebuilding shared contracts:

```sh
pnpm --filter @some-agent/shared dev
```

Wait for its initial successful build before starting the applications with
their usual dev commands. Restart a consumer if it does not reload a rebuilt
contract. Rebuild shared before production application builds as well.

## Imports

Backend validation uses the runtime export:

```ts
import { createNoteNodeSchema } from "@some-agent/shared";
```

Clients can import only the request type, without importing validation code:

```ts
import type { CreateNoteNodeInput } from "@some-agent/shared";
```

Each request has an input type derived with `z.input` and a parsed-output type
derived with `z.output`:

- `CreateNoteInput` / `CreateNote`: an empty object schema, unchanged from the backend.
- `UpdateNoteInput` / `UpdateNote`: required nullable string `name` and `purpose`.
- `CreateNoteNodeInput` / `CreateNoteNode`: UUID `id` and string `content`; empty
  content is valid.

Input and output shapes are identical for these schemas today. These are HTTP
body types, so trusted caller identity is not included. Moving the schemas does
not add request validation to routes that did not previously use them.

Type imports do not perform runtime validation. The backend still calls
`safeParse`, adds server-side caller identity, and checks parent-note ownership.

## Verification

```sh
pnpm --filter @some-agent/shared typecheck
pnpm --filter @some-agent/shared test
```

The test command builds first, then checks the real package export with Node's
built-in test runner. It requires no server or database.
