import { useState } from "react";
import { TbPigMoney } from "react-icons/tb";
import TransactionInfoCard from "../shared/TransactionInfoCard";
import DeleteAlert from "../shared/DeleteAlert";

const ExpenseList = ({ expenses, onDelete }) => {
  const [deleteId, setDeleteId] = useState(null);

  const handleDeleteConfirm = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="chart-container text-center py-12" id="expense-list">
        <TbPigMoney className="mx-auto text-text-muted mb-3" size={48} />
        <p className="text-text-secondary font-medium">No expense records yet</p>
        <p className="text-text-muted text-sm mt-1">Add your first expense</p>
      </div>
    );
  }

  return (
    <>
      <div className="chart-container" id="expense-list">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-text">Expense History</h3>
            <p className="text-xs text-text-muted">All expense transactions</p>
          </div>
          <span className="text-xs bg-expense-light text-expense px-3 py-1 rounded-full font-medium">
            {expenses.length} records
          </span>
        </div>
        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
          {expenses.map((item) => (
            <TransactionInfoCard
              key={item.id}
              title={item.title}
              icon={<TbPigMoney size={18} />}
              amount={item.amount}
              date={item.date}
              category={item.category}
              type="expense"
              onDelete={() => setDeleteId(item.id)}
            />
          ))}
        </div>
      </div>
      <DeleteAlert
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Expense"
      />
    </>
  );
};

export default ExpenseList;
