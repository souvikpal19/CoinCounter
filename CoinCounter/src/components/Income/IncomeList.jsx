import { useState } from "react";
import { IoWalletOutline } from "react-icons/io5";
import TransactionInfoCard from "../shared/TransactionInfoCard";
import DeleteAlert from "../shared/DeleteAlert";

const IncomeList = ({ income, onDelete }) => {
  const [deleteId, setDeleteId] = useState(null);

  const handleDeleteConfirm = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  if (!income || income.length === 0) {
    return (
      <div className="chart-container text-center py-12" id="income-list">
        <IoWalletOutline className="mx-auto text-text-muted mb-3" size={48} />
        <p className="text-text-secondary font-medium">No income records yet</p>
        <p className="text-text-muted text-sm mt-1">Add your first income source</p>
      </div>
    );
  }

  return (
    <>
      <div className="chart-container" id="income-list">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-text">Income History</h3>
            <p className="text-xs text-text-muted">All income transactions</p>
          </div>
          <span className="text-xs bg-income-light text-income px-3 py-1 rounded-full font-medium">
            {income.length} records
          </span>
        </div>
        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
          {income.map((item) => (
            <TransactionInfoCard
              key={item.id}
              title={item.source}
              icon={<IoWalletOutline size={18} />}
              amount={item.amount}
              date={item.date}
              category={item.category}
              type="income"
              onDelete={() => setDeleteId(item.id)}
            />
          ))}
        </div>
      </div>
      <DeleteAlert
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Income"
      />
    </>
  );
};

export default IncomeList;
