CREATE TABLE IF NOT EXISTS expense_entries (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  category VARCHAR(60) NOT NULL,
  expense_date DATE NOT NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_expense_entries_expense_date
  ON expense_entries (expense_date DESC);

CREATE INDEX IF NOT EXISTS idx_expense_entries_category
  ON expense_entries (category);

INSERT INTO expense_entries (title, amount, category, expense_date, notes)
SELECT title, amount, category, expense_date, notes
FROM (
  VALUES
    ('Groceries', 2450.75, 'Food', CURRENT_DATE - 1, 'Weekly supermarket run'),
    ('Uber to office', 380.00, 'Transport', CURRENT_DATE - 2, 'Morning commute'),
    ('Internet bill', 999.00, 'Bills', CURRENT_DATE - 4, 'Monthly broadband payment'),
    ('Movie night', 650.00, 'Entertainment', CURRENT_DATE - 6, 'Tickets and snacks'),
    ('Pharmacy', 420.50, 'Health', CURRENT_DATE - 8, 'Cold medicine and vitamins')
) AS sample_data(title, amount, category, expense_date, notes)
WHERE NOT EXISTS (
  SELECT 1
  FROM expense_entries
);

-- Example queries
--
-- List all expenses, newest first.
-- SELECT id, title, amount, category, expense_date, notes, created_at
-- FROM expense_entries
-- ORDER BY expense_date DESC, id DESC;
--
-- Total spend and entry count for the current month.
-- SELECT COUNT(*)::INT AS total_entries,
--        COALESCE(SUM(amount), 0)::NUMERIC(10, 2) AS total_spent
-- FROM expense_entries
-- WHERE date_trunc('month', expense_date) = date_trunc('month', CURRENT_DATE);
--
-- Category-wise spending summary.
-- SELECT category,
--        COUNT(*)::INT AS total_entries,
--        COALESCE(SUM(amount), 0)::NUMERIC(10, 2) AS total_spent
-- FROM expense_entries
-- GROUP BY category
-- ORDER BY total_spent DESC, category ASC;
--
-- Update an existing expense row.
-- UPDATE expense_entries
-- SET amount = 2600.00,
--     notes = 'Updated after adding household items'
-- WHERE id = 1;
--
-- Delete an expense row.
-- DELETE FROM expense_entries
-- WHERE id = 9999;
