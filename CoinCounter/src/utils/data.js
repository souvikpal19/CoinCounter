export const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Investments",
  "Business",
  "Rental Income",
  "Dividends",
  "Side Hustle",
  "Other",
];

export const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Shopping",
  "Transportation",
  "Entertainment",
  "Health & Fitness",
  "Utilities",
  "Rent",
  "Education",
  "Travel",
  "Insurance",
  "Subscriptions",
  "Other",
];

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const SEED_INCOME = [
  { id: "inc1", source: "Monthly Salary", amount: 5000, date: daysAgo(3), category: "Salary" },
  { id: "inc2", source: "Freelance Project", amount: 1200, date: daysAgo(8), category: "Freelance" },
  { id: "inc3", source: "Stock Dividends", amount: 350, date: daysAgo(16), category: "Dividends" },
  { id: "inc4", source: "Side Project", amount: 800, date: daysAgo(24), category: "Side Hustle" },
  { id: "inc5", source: "Monthly Salary", amount: 5000, date: daysAgo(35), category: "Salary" },
  { id: "inc6", source: "Investment Returns", amount: 450, date: daysAgo(47), category: "Investments" },
  { id: "inc7", source: "Freelance Design", amount: 900, date: daysAgo(58), category: "Freelance" },
  { id: "inc8", source: "Monthly Salary", amount: 5000, date: daysAgo(70), category: "Salary" },
  { id: "inc9", source: "Rental Income", amount: 1500, date: daysAgo(82), category: "Rental Income" },
  { id: "inc10", source: "Business Revenue", amount: 2200, date: daysAgo(94), category: "Business" },
];

export const SEED_EXPENSES = [
  { id: "exp1", title: "Grocery Shopping", amount: 250, date: daysAgo(1), category: "Food & Dining" },
  { id: "exp2", title: "Netflix Subscription", amount: 15, date: daysAgo(2), category: "Subscriptions" },
  { id: "exp3", title: "Gym Membership", amount: 50, date: daysAgo(5), category: "Health & Fitness" },
  { id: "exp4", title: "Electric Bill", amount: 120, date: daysAgo(7), category: "Utilities" },
  { id: "exp5", title: "Online Course", amount: 200, date: daysAgo(10), category: "Education" },
  { id: "exp6", title: "Restaurant Dinner", amount: 85, date: daysAgo(12), category: "Food & Dining" },
  { id: "exp7", title: "Uber Rides", amount: 45, date: daysAgo(14), category: "Transportation" },
  { id: "exp8", title: "Monthly Rent", amount: 1800, date: daysAgo(31), category: "Rent" },
  { id: "exp9", title: "Shopping Mall", amount: 320, date: daysAgo(38), category: "Shopping" },
  { id: "exp10", title: "Flight Tickets", amount: 450, date: daysAgo(45), category: "Travel" },
  { id: "exp11", title: "Health Insurance", amount: 200, date: daysAgo(63), category: "Insurance" },
  { id: "exp12", title: "Movie Night", amount: 35, date: daysAgo(72), category: "Entertainment" },
  { id: "exp13", title: "Gas Station", amount: 60, date: daysAgo(77), category: "Transportation" },
  { id: "exp14", title: "Weekly Groceries", amount: 180, date: daysAgo(85), category: "Food & Dining" },
];
