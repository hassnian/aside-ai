import { readdir, readFile } from 'node:fs/promises';
import { db } from './index.js';

const migrationsDir = new URL('./migrations/', import.meta.url);

try {
  await db.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY,
      run_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const { rows } = await db.query<{ name: string }>('SELECT name FROM schema_migrations');
  const applied = new Set(rows.map((row) => row.name));

  // Files are named 001_..., 002_..., so sorting by name gives the run order.
  const files = (await readdir(migrationsDir)).filter((f) => f.endsWith('.sql')).sort();

  let ran = 0;
  for (const file of files) {
    if (applied.has(file)) continue;

    const sql = await readFile(new URL(file, migrationsDir), 'utf8');
    // One connection so BEGIN/COMMIT apply to the same session.
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
      await client.query('COMMIT');
      console.log(`Applied ${file}`);
      ran++;
    } catch (error) {
      await client.query('ROLLBACK');
      console.error(`Failed ${file}, rolled back.`);
      throw error;
    } finally {
      client.release();
    }
  }

  console.log(ran === 0 ? 'Database is up to date.' : `Applied ${ran} migration(s).`);
} finally {
  await db.end();
}
