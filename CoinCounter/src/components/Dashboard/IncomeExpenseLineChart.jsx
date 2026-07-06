import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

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

const IncomeExpenseLineChart = ({ data }) => {
  return (
    <div className="chart-container" id="income-expense-line-chart">
      <h3 className="text-lg font-semibold text-text mb-1">Income & Expense Trends</h3>
      <p className="text-xs text-text-muted mb-6">Monthly trend analysis</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4e" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8b8ba7', fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8b8ba7', fontSize: 12 }} tickFormatter={(val) => `$${val}`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingTop: '16px', fontSize: '12px' }}
            formatter={(value) => <span style={{ color: '#8b8ba7', marginLeft: '4px' }}>{value}</span>}
          />
          <Line
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="#2ecc71"
            strokeWidth={2.5}
            dot={{ fill: '#2ecc71', r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: '#2ecc71', strokeWidth: 2, fill: '#0f0f1a' }}
          />
          <Line
            type="monotone"
            dataKey="expense"
            name="Expense"
            stroke="#e74c3c"
            strokeWidth={2.5}
            dot={{ fill: '#e74c3c', r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: '#e74c3c', strokeWidth: 2, fill: '#0f0f1a' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IncomeExpenseLineChart;
