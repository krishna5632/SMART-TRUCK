import AnalyticsChart from "../../component/dealer/AnalyticsChart.jsx";

const Analytics = () => {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Dealer Analytics</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <AnalyticsChart title="Total Trips" value={48} unit="" />
        <AnalyticsChart title="CO₂ Saved" value={3.2} unit="T" />
        <AnalyticsChart title="Avg Utilization" value={76} unit="%" />
      </div>
    </>
  );
};

export default Analytics;
