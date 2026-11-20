import { readFile } from 'node:fs/promises';
import { db } from './index.js';

try {
  const sql = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
  await db.query(sql);
  console.log('Database schema initialized.');
} finally {
  await db.end();
}
