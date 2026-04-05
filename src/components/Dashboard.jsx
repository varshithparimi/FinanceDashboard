import SummaryCards from "./SummaryCards";
import TrendChart from "./TrendChart";
import SpendingBreakdown from "./SpendingBreakdown";

export default function Dashboard({ transactions }) {
  return (
    <div className="page">
      <SummaryCards transactions={transactions} />
      <div className="grid-2">
        <TrendChart />
        <SpendingBreakdown transactions={transactions} />
      </div>
    </div>
  );
}
