import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;
const hasConnectionString = Boolean(process.env.DATABASE_URL);
const hasDiscreteConfig =
  Boolean(process.env.PGHOST) &&
  Boolean(process.env.PGDATABASE) &&
  Boolean(process.env.PGUSER);

const connectionConfig = hasConnectionString
  ? { connectionString: process.env.DATABASE_URL }
  : hasDiscreteConfig
    ? {
        host: process.env.PGHOST,
        port: Number(process.env.PGPORT) || 5432,
        database: process.env.PGDATABASE,
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD || undefined,
      }
    : {};

export const pool = new Pool({
  ...connectionConfig,
  ssl:
    process.env.NODE_ENV === 'production' && (hasConnectionString || hasDiscreteConfig)
      ? { rejectUnauthorized: false }
      : false,
});

export async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expense_entries (
      id SERIAL PRIMARY KEY,
      title VARCHAR(120) NOT NULL,
      amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
      category VARCHAR(60) NOT NULL,
      expense_date DATE NOT NULL,
      notes TEXT DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_expense_entries_expense_date
      ON expense_entries (expense_date DESC);
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_expense_entries_category
      ON expense_entries (category);
  `);
}

export function mapExpenseRow(row) {
  return {
    ...row,
    amount: Number(row.amount),
  };
}
