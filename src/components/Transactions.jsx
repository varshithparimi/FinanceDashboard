import { useState, useMemo } from "react";
import { CATEGORIES, CAT_COLORS } from "../data/transactions";
import { formatSigned } from "../utils/format";
import TransactionModal from "./TransactionModal";

function exportToCSV(rows) {
  const header = ["Date", "Description", "Category", "Type", "Amount"];
  const lines = rows.map((t) =>
    [t.date, t.desc, t.category, t.type, t.amount].join(",")
  );
  const csv = [header.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Transactions({
  transactions,
  onAdd,
  onUpdate,
  onDelete,
  role,
}) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const isAdmin = role === "admin";

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.desc.toLowerCase().includes(q));
    }
    if (categoryFilter !== "All") {
      result = result.filter((t) => t.category === categoryFilter);
    }
    if (typeFilter !== "All") {
      result = result.filter((t) => t.type === typeFilter);
    }

    result.sort((a, b) => {
      let va = sortKey === "amount" ? Math.abs(a.amount) : a[sortKey];
      let vb = sortKey === "amount" ? Math.abs(b.amount) : b[sortKey];
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, search, categoryFilter, typeFilter, sortKey, sortDir]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sortArrow = (key) => {
    if (sortKey !== key) return "";
    return sortDir === "asc" ? " ↑" : " ↓";
  };

  const handleSave = (formData) => {
    if (editing) {
      onUpdate(editing.id, formData);
    } else {
      onAdd(formData);
    }
    setModalOpen(false);
    setEditing(null);
  };

  const openEdit = (txn) => {
    setEditing(txn);
    setModalOpen(true);
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  return (
    <div className="page">
      <div className="section-header">
        <div className="section-title">Transactions</div>
        <div className="section-actions">
          <button className="export-btn" onClick={() => exportToCSV(filtered)}>
            ⬇ Export CSV
          </button>
          {isAdmin && (
            <button className="btn btn-primary" onClick={openAdd}>
              + Add
            </button>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <input
          className="filter-input"
          placeholder="Search transactions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <div>No transactions match your filters</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th onClick={() => handleSort("date")}>Date{sortArrow("date")}</th>
                  <th onClick={() => handleSort("desc")}>Description{sortArrow("desc")}</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th
                    onClick={() => handleSort("amount")}
                    style={{ textAlign: "right" }}
                  >
                    Amount{sortArrow("amount")}
                  </th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const color = CAT_COLORS[t.category] || "#888";
                  return (
                    <tr key={t.id}>
                      <td
                        style={{
                          color: "var(--muted)",
                          fontFamily: "var(--font-mono)",
                          fontSize: 12,
                        }}
                      >
                        {t.date}
                      </td>
                      <td>{t.desc}</td>
                      <td>
                        <span
                          className="category-badge"
                          style={{
                            background: `${color}22`,
                            color,
                          }}
                        >
                          {t.category}
                        </span>
                      </td>
                      <td>
                        <span className={`type-pill ${t.type}`}>
                          {t.type}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <span
                          className={
                            t.amount >= 0
                              ? "amount-positive"
                              : "amount-negative"
                          }
                        >
                          {formatSigned(t.amount)}
                        </span>
                      </td>
                      {isAdmin && (
                        <td>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button
                              className="btn btn-subtle"
                              onClick={() => openEdit(t)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-danger"
                              onClick={() => onDelete(t.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="result-count">
        Showing {filtered.length} of {transactions.length} transactions
      </div>

      {modalOpen && (
        <TransactionModal
          existing={editing}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
