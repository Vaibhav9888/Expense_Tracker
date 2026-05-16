import { useEffect, useMemo, useState } from 'react';

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

const initialForm = {
  title: '',
  amount: '',
  category: 'Food',
  expenseDate: new Date().toISOString().slice(0, 10),
  notes: '',
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const stats = useMemo(() => {
    const totalSpent = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthSpent = expenses
      .filter((expense) => expense.expense_date.startsWith(currentMonth))
      .reduce((sum, expense) => sum + Number(expense.amount), 0);
    const biggestExpense = expenses.reduce(
      (biggest, expense) => (Number(expense.amount) > Number(biggest.amount || 0) ? expense : biggest),
      {}
    );

    return {
      totalSpent,
      monthSpent,
      totalEntries: expenses.length,
      biggestExpense,
    };
  }, [expenses]);

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        setError('');
        const response = await fetch('/api/expenses');

        if (!response.ok) {
          throw new Error('Failed to load expenses.');
        }

        const data = await response.json();
        setExpenses(data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadExpenses();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save expense.');
      }

      setExpenses((current) => [data, ...current]);
      setForm({ ...initialForm, expenseDate: new Date().toISOString().slice(0, 10) });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (expenseId) => {
    try {
      setError('');
      const response = await fetch(`/api/expenses/${expenseId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete expense.');
      }

      setExpenses((current) => current.filter((expense) => expense.id !== expenseId));
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="app-shell">
      <main className="container">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Expense tracker</p>
            <h1>Track daily spending with a simple full-stack app.</h1>
            <p className="hero-copy">
              Add expenses, review your latest entries, and keep an eye on your monthly spend.
            </p>
          </div>
          <div className="hero-stats">
            <article>
              <span>Total spent</span>
              <strong>{currencyFormatter.format(stats.totalSpent)}</strong>
            </article>
            <article>
              <span>This month</span>
              <strong>{currencyFormatter.format(stats.monthSpent)}</strong>
            </article>
            <article>
              <span>Entries</span>
              <strong>{stats.totalEntries}</strong>
            </article>
          </div>
        </section>

        {error ? <div className="alert">{error}</div> : null}

        <section className="content-grid">
          <div className="panel">
            <div className="panel-header">
              <h2>Add expense</h2>
              <p>Save a new purchase or bill.</p>
            </div>

            <form className="expense-form" onSubmit={handleSubmit}>
              <label>
                <span>Title</span>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Groceries"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  <span>Amount</span>
                  <input
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                  />
                </label>

                <label>
                  <span>Category</span>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                <span>Date</span>
                <input
                  name="expenseDate"
                  type="date"
                  value={form.expenseDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                <span>Notes</span>
                <textarea
                  name="notes"
                  rows="4"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Optional details"
                />
              </label>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save expense'}
              </button>
            </form>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Recent expenses</h2>
              <p>
                {stats.biggestExpense?.title
                  ? `Highest: ${stats.biggestExpense.title} (${currencyFormatter.format(
                      Number(stats.biggestExpense.amount)
                    )})`
                  : 'No expenses yet.'}
              </p>
            </div>

            {isLoading ? (
              <div className="empty-state">Loading expenses...</div>
            ) : expenses.length ? (
              <div className="expense-list">
                {expenses.map((expense) => (
                  <article className="expense-item" key={expense.id}>
                    <div>
                      <div className="expense-topline">
                        <h3>{expense.title}</h3>
                        <span>{currencyFormatter.format(Number(expense.amount))}</span>
                      </div>
                      <p className="expense-meta">
                        <span>{expense.category}</span>
                        <span>{new Date(expense.expense_date).toLocaleDateString()}</span>
                      </p>
                      {expense.notes ? <p className="expense-notes">{expense.notes}</p> : null}
                    </div>
                    <button
                      type="button"
                      className="ghost-button"
                      onClick={() => handleDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">Add your first expense to get started.</div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
