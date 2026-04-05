import { useState, useEffect } from "react";
import { INITIAL_TRANSACTIONS } from "../data/transactions";

const STORAGE_KEY = "finlens_transactions";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState(loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // storage might be unavailable in some envs, fail silently
    }
  }, [transactions]);

  const addTransaction = (txn) => {
    setTransactions((prev) => [...prev, { id: Date.now(), ...txn }]);
  };

  const updateTransaction = (id, updates) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return { transactions, addTransaction, updateTransaction, deleteTransaction };
}
