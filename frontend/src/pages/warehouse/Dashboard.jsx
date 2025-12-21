import { useEffect, useRef } from "react";
import gsap from "gsap";
import MetricsCard from "../../component/warehouse/MetricsCard";
import {
  Package,
  Send,
  Truck,
  CheckCircle,
  AlertTriangle,
  Clock,
  Activity
} from "lucide-react";

/* ================= DUMMY DATA ================= */
const metrics = {
  new: 222,
  ready: 60,
  inTransit: 2000,
  delivered: 3600,

  delays: [
    { route: "Valencia – Barcelona", truck: "B45324", arrival: "07:05 AM", delay: "5.5h" },
    { route: "Cordoba – Barcelona", truck: "B43987", arrival: "10:05 AM", delay: "2.5h" },
    { route: "Seville – Barcelona", truck: "B45322", arrival: "11:40 AM", delay: "0.5h" }
  ],

  processed: "1010 / 2020",
  orders: "650 / 1300",
  requests: "10 / 20",

  trucks: [
    { id: "V45322", fill: 90 },
    { id: "S890324", fill: 50 },
    { id: "S423426", fill: 25 }
  ],

  requestsList: [
    { title: "Parcel redirection", route: "Valencia – Barcelona", time: "1 min ago" },
    { title: "Packing problem", route: "Barcelona – Seville", time: "10 min ago" },
    { title: "Machine breakdown", route: "Madrid – Barcelona", time: "20 min ago" }
  ]
};

const Dashboard = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out"
      }
    );
  }, []);

  return (
    <div className="space-y-8" ref={sectionRef}>

      {/* ================= HEADER ================= */}
      <h1 className="text-2xl font-bold text-gray-800">Overview</h1>

      {/* ================= METRICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricsCard title="New packages" value={metrics.new} icon={Package} />
        <MetricsCard title="Ready for shipping" value={metrics.ready} icon={Send} />
        <MetricsCard title="In transit" value={metrics.inTransit} icon={Truck} />
        <MetricsCard title="Delivered" value={metrics.delivered} icon={CheckCircle} />
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ===== Delayed Delivery ===== */}
        <div className="bg-white rounded-xl border p-6 lg:col-span-2">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              Delayed delivery
            </h2>
            <span className="text-sm text-gray-400 cursor-pointer">Show all</span>
          </div>

          <table className="w-full text-sm">
            <thead className="border-b text-gray-400">
              <tr>
                <th className="text-left py-2">Destination</th>
                <th className="text-left py-2">Truck</th>
                <th className="text-left py-2">Arrival</th>
                <th className="text-left py-2">Delay</th>
              </tr>
            </thead>
            <tbody>
              {metrics.delays.map((d, i) => (
                <tr key={i} className="border-b last:border-none text-gray-700">
                  <td className="py-3">{d.route}</td>
                  <td>{d.truck}</td>
                  <td>{d.arrival}</td>
                  <td className="text-red-500">{d.delay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== Daily Plan ===== */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Daily plan
          </h2>

          <div className="space-y-4 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Shipments processed</span>
              <span>{metrics.processed}</span>
            </div>
            <div className="flex justify-between">
              <span>Orders processed</span>
              <span>{metrics.orders}</span>
            </div>
            <div className="flex justify-between">
              <span>Requests considered</span>
              <span>{metrics.requests}</span>
            </div>
          </div>

          <div className="mt-6 h-32 border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400">
            Analytics coming soon
          </div>
        </div>
      </div>

      {/* ================= BOTTOM GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ===== Available Trucks ===== */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Available trucks
          </h2>

          <div className="space-y-4">
            {metrics.trucks.map((t, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1 text-gray-700">
                  <span>{t.id}</span>
                  <span>{t.fill}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded">
                  <div
                    className="h-2 bg-gray-800 rounded"
                    style={{ width: `${t.fill}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Recent Requests ===== */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Recent requests
          </h2>

          <div className="space-y-4">
            {metrics.requestsList.map((r, i) => (
              <div key={i} className="flex justify-between text-sm">
                <div>
                  <p className="font-medium text-gray-700">{r.title}</p>
                  <p className="text-gray-400">{r.route}</p>
                </div>
                <span className="text-gray-400">{r.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
