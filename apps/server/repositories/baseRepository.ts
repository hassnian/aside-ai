import { DatabaseError, type Pool } from "pg"
import { DbError } from "@/errors/DbError.js"
import { DbForeignKeyViolationError } from "@/errors/DbForeignKeyViolationError.js"

export class BaseRepository {
	constructor(private executor: Pool) {}

	protected async queryOne<T>(query: string, params: Array<unknown>) {
  	const response = await this.queryMany<T>(query, params)

  	return response[0] as T
  }

  protected async queryMany<T>(query: string, params: Array<unknown>) {
		try {
			const response = await this.executor.query(query, params)

			return response.rows as T[]
		} catch (error) {
			if (error instanceof DatabaseError) {
				switch (error.code) {
					case "23503":
						throw new DbForeignKeyViolationError(error)
					default:
						throw new DbError(error)
				}
			}

			throw error
		}
	}
}
