import { formatCurrency } from "../../utils/helper";

const STYLES = {
  balance: {
    bg: "bg-balance-light",
    border: "border-balance/20",
    text: "text-balance",
    shadow: "shadow-balance/10",
    gradient: "from-balance/20 to-balance/5",
  },
  income: {
    bg: "bg-income-light",
    border: "border-income/20",
    text: "text-income",
    shadow: "shadow-income/10",
    gradient: "from-income/20 to-income/5",
  },
  expense: {
    bg: "bg-expense-light",
    border: "border-expense/20",
    text: "text-expense",
    shadow: "shadow-expense/10",
    gradient: "from-expense/20 to-expense/5",
  },
};

const InfoCard = ({ icon, label, value, type = "balance" }) => {
  const style = STYLES[type];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${style.border} bg-surface p-5 shadow-lg ${style.shadow} transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group`}
      id={`info-card-${type}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-50`} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className={`w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center ${style.text} transition-transform duration-300 group-hover:scale-110`}>
            {icon}
          </div>
        </div>
        <p className="text-sm text-text-secondary font-medium mb-1">{label}</p>
        <h3 className={`text-2xl font-bold ${style.text}`}>
          {formatCurrency(value)}
        </h3>
      </div>
    </div>
  );
};

export default InfoCard;
