import { useState } from "react";
import "./App.css";
import { useTransactions } from "./hooks/useTransactions";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

const TABS = [
  { id: "dashboard", label: "📊 Overview" },
  { id: "transactions", label: "💳 Transactions" },
  { id: "insights", label: "✨ Insights" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [role, setRole] = useState("admin");

  const { transactions, addTransaction, updateTransaction, deleteTransaction } =
    useTransactions();

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          Finance<span>Dashboard</span>
        </div>
        <div className="header-right">
          <span className={`role-badge ${role}`}>{role}</span>
          <select
            className="role-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>
      </header>

      <nav className="nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === "dashboard" && (
          <Dashboard transactions={transactions} />
        )}
        {activeTab === "transactions" && (
          <Transactions
            transactions={transactions}
            onAdd={addTransaction}
            onUpdate={updateTransaction}
            onDelete={deleteTransaction}
            role={role}
          />
        )}
        {activeTab === "insights" && (
          <Insights transactions={transactions} />
        )}
      </main>
    </div>
  );
}
