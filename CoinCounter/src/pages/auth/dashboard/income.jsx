import { useTransactions } from "../../../hooks/useTransactions";
import { IoTrendingUpOutline } from "react-icons/io5";
import InfoCard from "../../../components/Cards/InfoCard";
import AddIncomeForm from "../../../components/Income/AddIncomeForm";
import IncomeList from "../../../components/Income/IncomeList";
import { getTotalIncome } from "../../../utils/helper";

const Income = () => {
  const { income, addIncome, deleteIncome } = useTransactions();
  const totalIncome = getTotalIncome(income);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Income</h1>
        <p className="text-sm text-text-muted mt-1">Manage your income sources</p>
      </div>

      {/* Income Card */}
      <div className="max-w-sm">
        <InfoCard
          icon={<IoTrendingUpOutline size={24} />}
          label="Total Income"
          value={totalIncome}
          type="income"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <AddIncomeForm onAddIncome={addIncome} />
        </div>
        <div className="lg:col-span-3">
          <IncomeList income={income} onDelete={deleteIncome} />
        </div>
      </div>
    </div>
  );
};

export default Income;
