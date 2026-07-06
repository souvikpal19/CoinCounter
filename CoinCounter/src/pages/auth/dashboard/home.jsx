import { useTransactions } from "../../../hooks/useTransactions";
import { IoWalletOutline, IoTrendingUpOutline, IoTrendingDownOutline, IoDownloadOutline } from "react-icons/io5";
import InfoCard from "../../../components/Cards/InfoCard";
import FinanceOverviewChart from "../../../components/Dashboard/FinanceOverviewChart";
import ExpenseDistributionChart from "../../../components/Dashboard/ExpenseDistributionChart";
import IncomeExpenseLineChart from "../../../components/Dashboard/IncomeExpenseLineChart";
import Last30DaysExpenses from "../../../components/Dashboard/Last30DaysExpenses";
import RecentTransactions from "../../../components/Dashboard/RecentTransactions";
import {
  getTotalIncome,
  getTotalExpense,
  getBalance,
  getMonthlyData,
  getExpensesByCategory,
  getLast30DaysExpenses,
  getRecentTransactions,
} from "../../../utils/helper";

const Home = () => {
  const { income, expenses } = useTransactions();

  const totalIncome = getTotalIncome(income);
  const totalExpense = getTotalExpense(expenses);
  const balance = getBalance(income, expenses);
  const monthlyData = getMonthlyData(income, expenses);
  const expensesByCategory = getExpensesByCategory(expenses);
  const last30Days = getLast30DaysExpenses(expenses);
  const recentTransactions = getRecentTransactions(income, expenses);

  const handleDownloadExcel = async () => {
    const XLSX = await import("xlsx");
    const allTransactions = [
      ...income.map((item) => ({
        Type: "Income",
        Description: item.source,
        Amount: item.amount,
        Category: item.category,
        Date: item.date,
      })),
      ...expenses.map((item) => ({
        Type: "Expense",
        Description: item.title,
        Amount: item.amount,
        Category: item.category,
        Date: item.date,
      })),
    ].sort((a, b) => new Date(b.Date) - new Date(a.Date));

    const worksheet = XLSX.utils.json_to_sheet(allTransactions);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

    // Auto-size columns
    const colWidths = Object.keys(allTransactions[0] || {}).map((key) => ({
      wch: Math.max(key.length, ...allTransactions.map((row) => String(row[key]).length)) + 2,
    }));
    worksheet["!cols"] = colWidths;

    XLSX.writeFile(workbook, `CoinCounter_Report_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text">Dashboard</h1>
          <p className="text-sm text-text-muted mt-1">Your financial overview at a glance</p>
        </div>
        <button
          onClick={handleDownloadExcel}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-border hover:border-primary/30 text-text-secondary hover:text-primary transition-all duration-200 text-sm font-medium group"
          id="download-excel-btn"
        >
          <IoDownloadOutline size={18} className="group-hover:animate-bounce" />
          <span className="hidden sm:inline">Export Excel</span>
        </button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InfoCard
          icon={<IoWalletOutline size={24} />}
          label="Total Balance"
          value={balance}
          type="balance"
        />
        <InfoCard
          icon={<IoTrendingUpOutline size={24} />}
          label="Total Income"
          value={totalIncome}
          type="income"
        />
        <InfoCard
          icon={<IoTrendingDownOutline size={24} />}
          label="Total Expenses"
          value={totalExpense}
          type="expense"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FinanceOverviewChart data={monthlyData} />
        <ExpenseDistributionChart data={expensesByCategory} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeExpenseLineChart data={monthlyData} />
        <Last30DaysExpenses data={last30Days} />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions transactions={recentTransactions} />
    </div>
  );
};

export default Home;
