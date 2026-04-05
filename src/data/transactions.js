export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: "2024-01-03", desc: "Salary Deposit",      amount:  85000, category: "Income",        type: "income"  },
  { id: 2,  date: "2024-01-05", desc: "Amazon Shopping",     amount:  -3200, category: "Shopping",      type: "expense" },
  { id: 3,  date: "2024-01-07", desc: "Swiggy Order",        amount:   -850, category: "Food",          type: "expense" },
  { id: 4,  date: "2024-01-10", desc: "Netflix",             amount:   -649, category: "Entertainment", type: "expense" },
  { id: 5,  date: "2024-01-12", desc: "Freelance Payment",   amount:  22000, category: "Income",        type: "income"  },
  { id: 6,  date: "2024-01-14", desc: "Electricity Bill",    amount:  -1800, category: "Utilities",     type: "expense" },
  { id: 7,  date: "2024-01-16", desc: "Zomato",              amount:   -620, category: "Food",          type: "expense" },
  { id: 8,  date: "2024-01-18", desc: "Gym Membership",      amount:  -2500, category: "Health",        type: "expense" },
  { id: 9,  date: "2024-01-20", desc: "Udemy Course",        amount:  -4999, category: "Education",     type: "expense" },
  { id: 10, date: "2024-01-22", desc: "Dividend Income",     amount:   5600, category: "Income",        type: "income"  },
  { id: 11, date: "2024-01-25", desc: "Rent",                amount: -18000, category: "Housing",       type: "expense" },
  { id: 12, date: "2024-01-28", desc: "Petrol",              amount:  -2200, category: "Transport",     type: "expense" },
  { id: 13, date: "2024-02-01", desc: "Salary Deposit",      amount:  85000, category: "Income",        type: "income"  },
  { id: 14, date: "2024-02-03", desc: "Grocery Store",       amount:  -4500, category: "Food",          type: "expense" },
  { id: 15, date: "2024-02-06", desc: "Medical Checkup",     amount:  -1500, category: "Health",        type: "expense" },
  { id: 16, date: "2024-02-09", desc: "Spotify",             amount:   -119, category: "Entertainment", type: "expense" },
  { id: 17, date: "2024-02-12", desc: "Consulting Project",  amount:  35000, category: "Income",        type: "income"  },
  { id: 18, date: "2024-02-15", desc: "Internet Bill",       amount:   -999, category: "Utilities",     type: "expense" },
  { id: 19, date: "2024-02-18", desc: "Books",               amount:   -890, category: "Education",     type: "expense" },
  { id: 20, date: "2024-02-20", desc: "Restaurant Dinner",   amount:  -3200, category: "Food",          type: "expense" },
  { id: 21, date: "2024-02-24", desc: "Rent",                amount: -18000, category: "Housing",       type: "expense" },
  { id: 22, date: "2024-02-26", desc: "Uber",                amount:  -1800, category: "Transport",     type: "expense" },
  { id: 23, date: "2024-03-01", desc: "Salary Deposit",      amount:  85000, category: "Income",        type: "income"  },
  { id: 24, date: "2024-03-04", desc: "Flipkart Sale",       amount:  -6700, category: "Shopping",      type: "expense" },
  { id: 25, date: "2024-03-07", desc: "Pharmacy",            amount:  -2100, category: "Health",        type: "expense" },
  { id: 26, date: "2024-03-10", desc: "Stock Dividend",      amount:   8900, category: "Income",        type: "income"  },
  { id: 27, date: "2024-03-13", desc: "Movie Tickets",       amount:  -1200, category: "Entertainment", type: "expense" },
  { id: 28, date: "2024-03-17", desc: "Electricity Bill",    amount:  -2100, category: "Utilities",     type: "expense" },
  { id: 29, date: "2024-03-20", desc: "Swiggy",              amount:   -990, category: "Food",          type: "expense" },
  { id: 30, date: "2024-03-25", desc: "Rent",                amount: -18000, category: "Housing",       type: "expense" },
];

export const MONTHLY_TREND = [
  { month: "Oct", income: 92000,  expenses: 48000, balance: 44000 },
  { month: "Nov", income: 88000,  expenses: 52000, balance: 36000 },
  { month: "Dec", income: 115000, expenses: 68000, balance: 47000 },
  { month: "Jan", income: 112600, expenses: 30019, balance: 82581 },
  { month: "Feb", income: 120000, expenses: 31008, balance: 88992 },
  { month: "Mar", income: 93900,  expenses: 31090, balance: 62810 },
];

export const CATEGORIES = [
  "All", "Income", "Food", "Housing", "Shopping",
  "Transport", "Health", "Entertainment", "Utilities", "Education",
];

export const CAT_COLORS = {
  Income:        "#4ade80",
  Food:          "#fb923c",
  Housing:       "#60a5fa",
  Shopping:      "#f472b6",
  Transport:     "#a78bfa",
  Health:        "#34d399",
  Entertainment: "#fbbf24",
  Utilities:     "#94a3b8",
  Education:     "#e879f9",
};
