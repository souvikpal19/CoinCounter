import { IoTrashOutline } from "react-icons/io5";
import { formatCurrency, formatDate } from "../../utils/helper";

const TransactionInfoCard = ({ title, icon, amount, date, category, type, onDelete }) => {
  const isIncome = type === "income";

  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-surface-light/50 border border-border/50 hover:border-border transition-all duration-200 group">
      <div className="flex items-center gap-4">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${
            isIncome ? "bg-income-light text-income" : "bg-expense-light text-expense"
          }`}
        >
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-medium text-text">{title}</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-text-muted">{formatDate(date)}</span>
            <span className="text-xs text-text-muted">•</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              isIncome ? "bg-income-light text-income" : "bg-expense-light text-expense"
            }`}>
              {category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className={`text-sm font-semibold ${
          isIncome ? "text-income" : "text-expense"
        }`}>
          {isIncome ? "+" : "-"}{formatCurrency(amount)}
        </span>
        {onDelete && (
          <button
            onClick={onDelete}
            className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-expense-light text-text-muted hover:text-expense transition-all duration-200"
            title="Delete"
          >
            <IoTrashOutline size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionInfoCard;
