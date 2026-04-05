# Finance Dashboard

A personal finance dashboard built as a frontend assignment. Tracks income, expenses and spending patterns with a simulated role-based UI.

Built with React + Recharts. All data is mocked — no backend.

---

## Running locally

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

---

## Project structure

```
src/
├── components/
│   ├── Dashboard.jsx         # Overview tab
│   ├── Transactions.jsx      # Transaction table with filter/sort
│   ├── TransactionModal.jsx  # Add / edit form
│   ├── Insights.jsx          # Charts and spend analysis
│   ├── SummaryCards.jsx      # Balance / income / expense cards
│   ├── TrendChart.jsx        # 6-month area chart
│   └── SpendingBreakdown.jsx # Donut chart + category legend
├── data/
│   └── transactions.js       # Mock data and constants
├── hooks/
│   └── useTransactions.js    # State + localStorage persistence
├── utils/
│   └── format.js             # Currency formatting, summary helpers
├── App.jsx
├── App.css
└── main.jsx
```

---

## Features

**Overview tab** — summary cards for balance, income, expenses and savings rate. Area chart for the last 6 months, donut chart for spending by category.

**Transactions tab** — searchable, filterable table. Sortable by date, description or amount. CSV export works on the filtered view so you only export what you're looking at. Add / edit / delete is gated behind the Admin role.

**Insights tab** — top spending category, net savings, average expense per transaction, month-on-month spend change. Bar chart comparing income vs expenses by month, plus a ranked category breakdown.

**Role switcher** — dropdown in the header to toggle between Admin and Viewer. Viewer gets a read-only view; the add/edit/delete buttons don't render at all (not just disabled). Kept it simple since there's no auth backend.

**Persistence** — transactions are saved to `localStorage` so edits survive a page refresh. Falls back to the seed data if storage isn't available.

---

## A few decisions worth mentioning

Filtering and sorting run inside a `useMemo` so they only recompute when the data or filter values actually change — avoids unnecessary re-renders as you type in the search box.

The custom hook `useTransactions` owns all mutation logic (add / update / delete) so the components just call functions and don't touch state directly. Made it easier to reason about what can change data and where.

CSS is a single flat file using custom properties. I could have used Tailwind or CSS modules but for a project this size a single well-organised stylesheet is easier to read and tweak.

---

## Deploying to GitHub Pages

```bash
npm run deploy
```

Then go to **Settings → Pages** in your repo and set the source branch to `gh-pages`.

Make sure the `base` in `vite.config.js` matches your repo name before deploying.

---

## Tech

- React 18
- Recharts
- Vite
- Plain CSS (no component library)
