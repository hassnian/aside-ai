import { Pool } from "pg";

export class BaseRepository {
  constructor(private executor: Pool) {}

  protected async queryOne<T>(query: string, params: Array<unknown>) {
    const response = await this.executor.query(query, params)

    return response.rows[0] as T
  }
}
