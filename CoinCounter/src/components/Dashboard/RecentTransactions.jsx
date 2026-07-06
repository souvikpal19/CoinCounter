import { formatCurrency, formatDate } from "../../utils/helper";
import { IoTrendingUpOutline, IoTrendingDownOutline } from "react-icons/io5";

const RecentTransactions = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="chart-container" id="recent-transactions">
        <h3 className="text-lg font-semibold text-text mb-4">Recent Transactions</h3>
        <p className="text-text-muted text-sm text-center py-8">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="chart-container" id="recent-transactions">
      <h3 className="text-lg font-semibold text-text mb-1">Recent Transactions</h3>
      <p className="text-xs text-text-muted mb-4">Your latest financial activity</p>
      <div className="space-y-2">
        {transactions.map((transaction) => {
          const isIncome = transaction.type === "income";
          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-light/50 transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isIncome ? "bg-income-light text-income" : "bg-expense-light text-expense"
                  }`}
                >
                  {isIncome ? <IoTrendingUpOutline size={18} /> : <IoTrendingDownOutline size={18} />}
                </div>
                <div>
                  <p className="text-sm font-medium text-text">
                    {transaction.source || transaction.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-muted">{formatDate(transaction.date)}</span>
                    <span className="text-xs text-text-muted">•</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                      isIncome ? "bg-income-light/50 text-income" : "bg-expense-light/50 text-expense"
                    }`}>
                      {transaction.category}
                    </span>
                  </div>
                </div>
              </div>
              <span className={`text-sm font-semibold ${
                isIncome ? "text-income" : "text-expense"
              }`}>
                {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTransactions;
