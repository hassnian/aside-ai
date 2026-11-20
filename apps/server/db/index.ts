import 'dotenv/config';
import { Pool } from 'pg';

const url = process.env.DATABASE_URL;

if (!url) throw new Error('DATABASE_URL is required. Copy .env.example to .env.');

export const db = new Pool({ connectionString: url });

db.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});
