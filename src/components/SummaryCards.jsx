import { useMemo } from "react";
import { formatCurrency, getSummary } from "../utils/format";

const cards = (income, expenses, balance) => [
  {
    icon: "💼",
    label: "Total Balance",
    value: formatCurrency(balance),
    color: balance >= 0 ? "#c8f542" : "#f87171",
    sub: "net across all transactions",
  },
  {
    icon: "📈",
    label: "Total Income",
    value: formatCurrency(income),
    color: "#4ade80",
    sub: "money received",
  },
  {
    icon: "📉",
    label: "Total Expenses",
    value: formatCurrency(expenses),
    color: "#f87171",
    sub: "money spent",
  },
  {
    icon: "🎯",
    label: "Savings Rate",
    value: income > 0 ? `${((balance / income) * 100).toFixed(1)}%` : "—",
    color: "#a78bfa",
    sub: "of income saved",
  },
];

export default function SummaryCards({ transactions }) {
  const { income, expenses, balance } = useMemo(
    () => getSummary(transactions),
    [transactions]
  );

  return (
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {cards(income, expenses, balance).map((card, i) => (
        <div
          key={card.label}
          className="summary-card fade-up"
          style={{ animationDelay: `${i * 0.07}s` }}
        >
          <div className="glow" style={{ background: card.color }} />
          <div className="summary-icon">{card.icon}</div>
          <div className="summary-label">{card.label}</div>
          <div className="summary-value" style={{ color: card.color }}>
            {card.value}
          </div>
          <div className="summary-sub">{card.sub}</div>
        </div>
      ))}
    </div>
  );
}
