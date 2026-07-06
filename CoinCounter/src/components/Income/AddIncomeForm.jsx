import { useState } from "react";
import { INCOME_CATEGORIES } from "../../utils/data";
import { IoAddCircleOutline } from "react-icons/io5";
import toast from "react-hot-toast";

const AddIncomeForm = ({ onAddIncome }) => {
  const [income, setIncome] = useState({
    source: "",
    amount: "",
    date: "",
    category: "",
  });

  const handleChange = (e) => {
    setIncome({ ...income, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!income.source || !income.amount || !income.date || !income.category) {
      toast.error("Please fill in all fields");
      return;
    }

    if (Number(income.amount) <= 0) {
      toast.error("Amount must be greater than zero");
      return;
    }

    onAddIncome(income);
    toast.success("Income added successfully!");
    setIncome({ source: "", amount: "", date: "", category: "" });
  };

  const inputClasses = "w-full bg-surface-light/50 border border-border rounded-xl px-4 py-3 text-sm text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-200";

  return (
    <div className="chart-container" id="add-income-form">
      <h3 className="text-lg font-semibold text-text mb-1">Add Income</h3>
      <p className="text-xs text-text-muted mb-6">Record a new income source</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Income Source</label>
          <input
            type="text"
            name="source"
            placeholder="e.g. Freelance Project"
            value={income.source}
            onChange={handleChange}
            className={inputClasses}
            id="income-source-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Amount ($)</label>
          <input
            type="number"
            name="amount"
            placeholder="e.g. 5000"
            value={income.amount}
            onChange={handleChange}
            className={inputClasses}
            min="0"
            step="0.01"
            id="income-amount-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Date</label>
          <input
            type="date"
            name="date"
            value={income.date}
            onChange={handleChange}
            className={`${inputClasses} [color-scheme:dark]`}
            id="income-date-input"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">Category</label>
          <select
            name="category"
            value={income.category}
            onChange={handleChange}
            className={inputClasses}
            id="income-category-select"
          >
            <option value="">Select category</option>
            {INCOME_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-income to-income/80 text-white font-medium text-sm hover:shadow-lg hover:shadow-income/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          id="add-income-btn"
        >
          <IoAddCircleOutline size={20} />
          Add Income
        </button>
      </form>
    </div>
  );
};

export default AddIncomeForm;
