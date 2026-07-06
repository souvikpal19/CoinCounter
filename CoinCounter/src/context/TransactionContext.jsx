import { useState } from "react";
import { SEED_INCOME, SEED_EXPENSES } from "../utils/data";
import { generateId } from "../utils/helper";
import { TransactionContext } from "./transactionContextValue";

const readStoredTransactions = () => {
  const fallback = {
    income: SEED_INCOME,
    expenses: SEED_EXPENSES,
  };

  try {
    const storedIncome = localStorage.getItem("income");
    const storedExpenses = localStorage.getItem("expenses");
    const income = storedIncome ? JSON.parse(storedIncome) : SEED_INCOME;
    const expenses = storedExpenses ? JSON.parse(storedExpenses) : SEED_EXPENSES;

    if (!storedIncome) {
      localStorage.setItem("income", JSON.stringify(SEED_INCOME));
    }

    if (!storedExpenses) {
      localStorage.setItem("expenses", JSON.stringify(SEED_EXPENSES));
    }

    return { income, expenses };
  } catch {
    localStorage.setItem("income", JSON.stringify(fallback.income));
    localStorage.setItem("expenses", JSON.stringify(fallback.expenses));
    return fallback;
  }
};

const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(readStoredTransactions);

  const addIncome = (incomeData) => {
    const newIncome = { ...incomeData, id: generateId() };
    setTransactions((currentTransactions) => {
      const income = [newIncome, ...currentTransactions.income];
      localStorage.setItem("income", JSON.stringify(income));
      return { ...currentTransactions, income };
    });
  };

  const deleteIncome = (id) => {
    setTransactions((currentTransactions) => {
      const income = currentTransactions.income.filter((item) => item.id !== id);
      localStorage.setItem("income", JSON.stringify(income));
      return { ...currentTransactions, income };
    });
  };

  const addExpense = (expenseData) => {
    const newExpense = { ...expenseData, id: generateId() };
    setTransactions((currentTransactions) => {
      const expenses = [newExpense, ...currentTransactions.expenses];
      localStorage.setItem("expenses", JSON.stringify(expenses));
      return { ...currentTransactions, expenses };
    });
  };

  const deleteExpense = (id) => {
    setTransactions((currentTransactions) => {
      const expenses = currentTransactions.expenses.filter((item) => item.id !== id);
      localStorage.setItem("expenses", JSON.stringify(expenses));
      return { ...currentTransactions, expenses };
    });
  };

  return (
    <TransactionContext.Provider
      value={{
        income: transactions.income,
        expenses: transactions.expenses,
        loading: false,
        addIncome,
        deleteIncome,
        addExpense,
        deleteExpense,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionProvider;
