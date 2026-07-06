import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-light border border-border rounded-xl p-3 shadow-xl">
        <p className="text-xs text-text-secondary mb-1 font-medium">{label}</p>
        <p className="text-sm font-semibold text-expense">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const Last30DaysExpenses = ({ data }) => {
  return (
    <div className="chart-container" id="last-30-days-chart">
      <h3 className="text-lg font-semibold text-text mb-1">Last 30 Days</h3>
      <p className="text-xs text-text-muted mb-6">Daily expense breakdown</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#8b8ba7', fontSize: 10 }}
            interval={6}
          />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(135, 92, 245, 0.05)' }} />
          <Bar dataKey="amount" fill="#875cf5" radius={[4, 4, 0, 0]} maxBarSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Last30DaysExpenses;
