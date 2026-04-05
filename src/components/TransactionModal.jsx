import { useState, useEffect } from "react";
import { CATEGORIES } from "../data/transactions";

const EMPTY_FORM = {
  desc: "",
  amount: "",
  date: new Date().toISOString().split("T")[0],
  category: "Food",
  type: "expense",
};

export default function TransactionModal({ existing, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // Populate form when editing an existing transaction
  useEffect(() => {
    if (existing) {
      setForm({
        desc: existing.desc,
        amount: Math.abs(existing.amount),
        date: existing.date,
        category: existing.category,
        type: existing.type,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [existing]);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    const amt = parseFloat(form.amount);
    if (!form.desc.trim() || !amt || !form.date) return;
    onSave({
      ...form,
      amount: form.type === "expense" ? -Math.abs(amt) : Math.abs(amt),
    });
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-title">
          {existing ? "Edit Transaction" : "New Transaction"}
        </div>

        <div className="form-field">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
            placeholder="e.g. Salary Deposit"
          />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Amount (₹)</label>
            <input
              className="form-input"
              type="number"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="form-field">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Category</label>
            <select
              className="form-input"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Type</label>
            <select
              className="form-input"
              value={form.type}
              onChange={(e) => set("type", e.target.value)}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {existing ? "Save Changes" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
