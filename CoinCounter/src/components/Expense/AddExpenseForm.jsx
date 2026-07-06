import { useState } from "react";
import { EXPENSE_CATEGORIES } from "../../utils/data";
import { IoAddCircleOutline } from "react-icons/io5";
import toast from "react-hot-toast";

const AddExpenseForm = ({ onAddExpense }) => {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    date: "",
    category: "",
  });

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!expense.title || !expense.amount || !expense.date || !expense.category) {
      toast.error("Please fill in all fields");
      return;
    }

    if (Number(expense.amount) <= 0) {
      toast.error("Amount must be greater than zero");
      return;
    }

    onAddExpense(expense);
    toast.success("Expense added successfully!");
    setExpense({ title: "", amount: "", date: "", category: "" });
  };

  const inputClasses = "w-full bg-surface-light/50 border border-border rounded-xl px-4 py-3 text-sm text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-200";

  return (
    <div className="chart-container" id="add-expense-form">
      <h3 className="text-lg font-semibold text-text mb-1">Add Expense</h3>
      <p className="text-xs text-text-muted mb-6">Record a new expense</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Expense Title</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Grocery Shopping"
            value={expense.title}
            onChange={handleChange}
            className={inputClasses}
            id="expense-title-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Amount ($)</label>
          <input
            type="number"
            name="amount"
            placeholder="e.g. 250"
            value={expense.amount}
            onChange={handleChange}
            className={inputClasses}
            min="0"
            step="0.01"
            id="expense-amount-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Date</label>
          <input
            type="date"
            name="date"
            value={expense.date}
            onChange={handleChange}
            className={`${inputClasses} [color-scheme:dark]`}
            id="expense-date-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Category</label>
          <select
            name="category"
            value={expense.category}
            onChange={handleChange}
            className={inputClasses}
            id="expense-category-select"
          >
            <option value="">Select category</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-expense to-expense/80 text-white font-medium text-sm hover:shadow-lg hover:shadow-expense/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          id="add-expense-btn"
        >
          <IoAddCircleOutline size={20} />
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpenseForm;
