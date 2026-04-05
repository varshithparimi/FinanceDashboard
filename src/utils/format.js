// Format a number as Indian Rupee string (always positive)
export const formatCurrency = (n) =>
  "₹" + Math.abs(n).toLocaleString("en-IN");

// Format with a leading + or - sign
export const formatSigned = (n) =>
  (n >= 0 ? "+" : "-") + formatCurrency(n);

// Group expense transactions by category and return sorted array
export const getSpendingByCategory = (transactions) => {
  const totals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + Math.abs(t.amount);
    });
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
};

// Summarise income, expenses, balance from a list of transactions
export const getSummary = (transactions) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = Math.abs(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
  );
  return { income, expenses, balance: income - expenses };
};
