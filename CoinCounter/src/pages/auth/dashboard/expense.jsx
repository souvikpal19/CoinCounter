import { useTransactions } from "../../../hooks/useTransactions";
import { IoTrendingDownOutline } from "react-icons/io5";
import InfoCard from "../../../components/Cards/InfoCard";
import AddExpenseForm from "../../../components/Expense/AddExpenseForm";
import ExpenseList from "../../../components/Expense/ExpenseList";
import { getTotalExpense } from "../../../utils/helper";

const Expense = () => {
  const { expenses, addExpense, deleteExpense } = useTransactions();
  const totalExpense = getTotalExpense(expenses);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Expenses</h1>
        <p className="text-sm text-text-muted mt-1">Track and manage your spending</p>
      </div>

      {/* Expense Card */}
      <div className="max-w-sm">
        <InfoCard
          icon={<IoTrendingDownOutline size={24} />}
          label="Total Expenses"
          value={totalExpense}
          type="expense"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <AddExpenseForm onAddExpense={addExpense} />
        </div>
        <div className="lg:col-span-3">
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </div>
      </div>
    </div>
  );
};

export default Expense;
