import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-light border border-border rounded-xl p-3 shadow-xl">
        <p className="text-xs text-text-secondary mb-2 font-medium">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.name}: ${entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const FinanceOverviewChart = ({ data }) => {
  return (
    <div className="chart-container" id="finance-overview-chart">
      <h3 className="text-lg font-semibold text-text mb-1">Financial Overview</h3>
      <p className="text-xs text-text-muted mb-6">Monthly income vs expenses comparison</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4e" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8b8ba7', fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8b8ba7', fontSize: 12 }} tickFormatter={(val) => `$${val}`} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(135, 92, 245, 0.05)' }} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingTop: '16px', fontSize: '12px' }}
            formatter={(value) => <span style={{ color: '#8b8ba7', marginLeft: '4px' }}>{value}</span>}
          />
          <Bar dataKey="income" name="Income" fill="#2ecc71" radius={[6, 6, 0, 0]} maxBarSize={40} />
          <Bar dataKey="expense" name="Expense" fill="#e74c3c" radius={[6, 6, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceOverviewChart;
