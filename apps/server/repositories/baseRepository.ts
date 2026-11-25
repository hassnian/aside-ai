import { DatabaseError, Pool } from "pg";
import { DbForeignKeyViolationError } from "../errors/DbForeignKeyViolationError.js";
import { DbError } from "../errors/DbError.js";

export class BaseRepository {
  constructor(private executor: Pool) {}

  protected async queryOne<T>(query: string, params: Array<unknown>) {
    try {
      const response = await this.executor.query(query, params)

      return response.rows[0] as T
    } catch (error) {
      if (error instanceof DatabaseError) {
        switch (error.code) {
          case '23503':
            throw new DbForeignKeyViolationError(error)
          default:
            throw new DbError(error)
        }
      }

      throw error
    }
  }
}
