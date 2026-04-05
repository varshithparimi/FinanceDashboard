import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { CAT_COLORS } from "../data/transactions";
import { formatCurrency, getSpendingByCategory } from "../utils/format";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#1a1a26",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
        fontFamily: "'DM Mono', monospace",
        fontSize: 12,
      }}
    >
      <span style={{ color: payload[0].payload.fill }}>
        {payload[0].name}: {formatCurrency(payload[0].value)}
      </span>
    </div>
  );
}

export default function SpendingBreakdown({ transactions }) {
  const data = useMemo(
    () =>
      getSpendingByCategory(transactions).map(([name, value]) => ({
        name,
        value,
        fill: CAT_COLORS[name] || "#888",
      })),
    [transactions]
  );

  const total = data.reduce((sum, d) => sum + d.value, 0);

  if (data.length === 0) {
    return (
      <div className="card fade-up">
        <div className="card-title">Spending Breakdown</div>
        <div className="empty">
          <div className="empty-icon">📊</div>
          <div>No expense data yet</div>
        </div>
      </div>
    );
  }

  return (
    <div className="card fade-up">
      <div className="card-title">Spending Breakdown</div>
      <div className="pie-row">
        <div style={{ width: 160, height: 160, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={72}
                dataKey="value"
                paddingAngle={3}
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={d.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="pie-legend">
          {data.slice(0, 6).map((d) => (
            <div key={d.name} className="pie-legend-item">
              <div className="pie-legend-row">
                <span className="pie-legend-name" style={{ color: d.fill }}>
                  {d.name}
                </span>
                <span className="pie-legend-val">{formatCurrency(d.value)}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((d.value / total) * 100).toFixed(1)}%`,
                    background: d.fill,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
