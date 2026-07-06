import moment from "moment";

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date) => {
  return moment(date).format("MMM DD, YYYY");
};

export const getTotalIncome = (income) => {
  return income.reduce((sum, item) => sum + Number(item.amount), 0);
};

export const getTotalExpense = (expenses) => {
  return expenses.reduce((sum, item) => sum + Number(item.amount), 0);
};

export const getBalance = (income, expenses) => {
  return getTotalIncome(income) - getTotalExpense(expenses);
};

export const getMonthlyData = (income, expenses) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const data = months.map((month, index) => {
    const monthIncome = income
      .filter((item) => new Date(item.date).getMonth() === index)
      .reduce((sum, item) => sum + Number(item.amount), 0);
    const monthExpense = expenses
      .filter((item) => new Date(item.date).getMonth() === index)
      .reduce((sum, item) => sum + Number(item.amount), 0);
    return { month, income: monthIncome, expense: monthExpense };
  });
  return data.filter((item) => item.income > 0 || item.expense > 0);
};

export const getExpensesByCategory = (expenses) => {
  const categories = {};
  expenses.forEach((expense) => {
    if (categories[expense.category]) {
      categories[expense.category] += Number(expense.amount);
    } else {
      categories[expense.category] = Number(expense.amount);
    }
  });
  return Object.entries(categories).map(([name, value]) => ({ name, value }));
};

export const getLast30DaysExpenses = (expenses) => {
  const today = new Date();
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
  const recentExpenses = expenses.filter(
    (expense) => new Date(expense.date) >= thirtyDaysAgo
  );
  const dailyData = {};
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    const key = moment(date).format("MMM DD");
    dailyData[key] = 0;
  }
  recentExpenses.forEach((expense) => {
    const key = moment(expense.date).format("MMM DD");
    if (dailyData[key] !== undefined) {
      dailyData[key] += Number(expense.amount);
    }
  });
  return Object.entries(dailyData).map(([date, amount]) => ({ date, amount }));
};

export const getRecentTransactions = (income, expenses) => {
  const allTransactions = [
    ...income.map((item) => ({ ...item, type: "income" })),
    ...expenses.map((item) => ({ ...item, type: "expense" })),
  ];
  return allTransactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
