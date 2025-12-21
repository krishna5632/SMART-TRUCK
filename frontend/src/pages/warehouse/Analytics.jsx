import MetricsCard from "../../component/warehouse/MetricsCard";

/* ================= DUMMY DATA ================= */
const dummyAnalytics = [
  { title: "Avg Utilization", value: "74%", icon: "📊" },
  { title: "Pooling Success", value: "62%", icon: "♻️" },
  { title: "Cost Saved", value: "₹1.2L", icon: "💰" },
  { title: "Emissions Reduced", value: "3.2T CO₂", icon: "🌱" },
  { title: "On-time Rate", value: "96%", icon: "⏱️" },
  { title: "Avg Cost/Unit", value: "₹850", icon: "💵" }
];

const Analytics = () => {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Warehouse Analytics</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {dummyAnalytics.map((metric, i) => (
          <MetricsCard 
            key={i} 
            title={metric.title} 
            value={metric.value} 
          />
        ))}
      </div>

      {/* Additional Analytics Sections */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Placeholder 1 */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Shipments by Status</h3>
          <div className="bg-gray-100 h-64 rounded flex items-center justify-center text-gray-400">
            Chart placeholder - Pending/Optimized/Booked/In Transit
          </div>
        </div>

        {/* Chart Placeholder 2 */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Cost Trends (7 Days)</h3>
          <div className="bg-gray-100 h-64 rounded flex items-center justify-center text-gray-400">
            Chart placeholder - Daily cost trend
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;
