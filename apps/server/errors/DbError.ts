import type { DatabaseError } from "pg";

export class DbError extends Error {
  readonly table?: string
  readonly constraint?: string

  constructor(original: DatabaseError) {
    super(original.message, { cause: original })
    this.table = original.table
    this.constraint = original.constraint
  }
}
