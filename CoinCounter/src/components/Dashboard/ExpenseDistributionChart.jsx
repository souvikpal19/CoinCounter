import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#875cf5", "#e74c3c", "#2ecc71", "#f39c12", "#3b82f6", "#e91e63", "#00bcd4", "#ff5722", "#9c27b0", "#607d8b", "#4caf50", "#795548"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-light border border-border rounded-xl p-3 shadow-xl">
        <p className="text-sm font-semibold text-text">{payload[0].name}</p>
        <p className="text-sm text-text-secondary">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const ExpenseDistributionChart = ({ data }) => {
  return (
    <div className="chart-container" id="expense-distribution-chart">
      <h3 className="text-lg font-semibold text-text mb-1">Expense Distribution</h3>
      <p className="text-xs text-text-muted mb-6">Spending breakdown by category</p>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span style={{ color: '#8b8ba7', fontSize: '11px', marginLeft: '4px' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseDistributionChart;
