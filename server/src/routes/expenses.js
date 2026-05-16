import { Router } from 'express';
import { mapExpenseRow, pool } from '../db.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, title, amount, category, expense_date, notes, created_at
       FROM expense_entries
       ORDER BY expense_date DESC, id DESC`
    );

    res.json(rows.map(mapExpenseRow));
  } catch (error) {
    next(error);
  }
});

router.get('/summary', async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT COUNT(*)::int AS total_entries, COALESCE(SUM(amount), 0)::float AS total_spent
       FROM expense_entries`
    );

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, amount, category, expenseDate, notes = '' } = req.body;

    if (!title || !category || !expenseDate) {
      return res.status(400).json({ message: 'Title, category, and date are required.' });
    }

    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a number greater than 0.' });
    }

    const { rows } = await pool.query(
      `INSERT INTO expense_entries (title, amount, category, expense_date, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, title, amount, category, expense_date, notes, created_at`,
      [title.trim(), numericAmount, category.trim(), expenseDate, notes.trim()]
    );

    res.status(201).json(mapExpenseRow(rows[0]));
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const expenseId = Number(req.params.id);

    if (!Number.isInteger(expenseId)) {
      return res.status(400).json({ message: 'Expense id must be a valid number.' });
    }

    const { rowCount } = await pool.query('DELETE FROM expense_entries WHERE id = $1', [expenseId]);

    if (!rowCount) {
      return res.status(404).json({ message: 'Expense not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
