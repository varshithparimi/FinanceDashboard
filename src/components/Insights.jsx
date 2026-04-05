import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MONTHLY_TREND, CAT_COLORS } from "../data/transactions";
import {
  formatCurrency,
  getSummary,
  getSpendingByCategory,
} from "../utils/format";
import SpendingBreakdown from "./SpendingBreakdown";

function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#1a1a26",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "10px 14px",
        fontFamily: "'DM Mono', monospace",
        fontSize: 12,
      }}
    >
      <div style={{ color: "#6b6b8a", marginBottom: 6 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.fill }}>
          {p.name}: ₹{Number(p.value).toLocaleString("en-IN")}
        </div>
      ))}
    </div>
  );
}

export default function Insights({ transactions }) {
  const { income, expenses, balance } = useMemo(
    () => getSummary(transactions),
    [transactions]
  );

  const catData = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions]
  );

  const topCategory = catData[0];

  const avgExpense = useMemo(() => {
    const expenseTxns = transactions.filter((t) => t.type === "expense");
    if (!expenseTxns.length) return 0;
    return (
      expenseTxns.reduce((sum, t) => sum + Math.abs(t.amount), 0) /
      expenseTxns.length
    );
  }, [transactions]);

  // Month-on-month spend change
  const momTrend = useMemo(() => {
    const byMonth = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const m = t.date.slice(0, 7);
        byMonth[m] = (byMonth[m] || 0) + Math.abs(t.amount);
      });
    const months = Object.entries(byMonth).sort();
    if (months.length < 2) return 0;
    const prev = months.at(-2)[1];
    const curr = months.at(-1)[1];
    return ((curr - prev) / prev * 100).toFixed(1);
  }, [transactions]);

  const trendUp = parseFloat(momTrend) > 0;

  const insightCards = [
    {
      icon: "🏆",
      label: "Top Spending Category",
      value: topCategory ? topCategory[0] : "—",
      note: topCategory ? `${formatCurrency(topCategory[1])} total` : "no data",
      color: topCategory ? CAT_COLORS[topCategory[0]] : "#888",
    },
    {
      icon: "💰",
      label: "Net Savings",
      value: formatCurrency(balance),
      note: income > 0 ? `${((balance / income) * 100).toFixed(1)}% of income` : "",
      color: "#c8f542",
    },
    {
      icon: "📊",
      label: "Avg Expense",
      value: formatCurrency(avgExpense),
      note: "per transaction",
      color: "#a78bfa",
    },
    {
      icon: trendUp ? "📈" : "📉",
      label: "Month-on-Month Spend",
      value: `${trendUp ? "+" : ""}${momTrend}%`,
      note: "vs previous month",
      color: trendUp ? "#f87171" : "#4ade80",
    },
  ];

  return (
    <div className="page">
      <div className="section-header">
        <div className="section-title">Insights</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {insightCards.map((card, i) => (
          <div
            key={card.label}
            className="insight-card fade-up"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className="insight-icon">{card.icon}</div>
            <div className="insight-label">{card.label}</div>
            <div className="insight-value" style={{ color: card.color }}>
              {card.value}
            </div>
            <div className="insight-note">{card.note}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Monthly bar chart spans full width */}
        <div
          className="card fade-up"
          style={{ gridColumn: "span 2" }}
        >
          <div className="card-title">Monthly Income vs Expenses</div>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={MONTHLY_TREND} barCategoryGap="35%" barGap={4}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b6b8a", fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b6b8a", fontSize: 10 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<BarTooltip />} />
              <Bar dataKey="income"   name="Income"   fill="#4ade80" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <SpendingBreakdown transactions={transactions} />

        {/* Category breakdown bars */}
        <div className="card fade-up">
          <div className="card-title">Top Categories by Spend</div>
          {catData.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📊</div>
              <div>No data yet</div>
            </div>
          ) : (
            catData.slice(0, 7).map(([name, value]) => {
              const max = catData[0][1];
              const color = CAT_COLORS[name] || "#888";
              return (
                <div key={name} style={{ marginBottom: 12 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ color, fontWeight: 500 }}>{name}</span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        color: "var(--muted2)",
                      }}
                    >
                      {formatCurrency(value)}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${((value / max) * 100).toFixed(1)}%`,
                        background: color,
                      }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
