import { useEffect, useRef } from "react";
import {
  Search,
  Truck,
  Fuel,
  Gauge,
  Package,
  MapPin,
  IndianRupee,
  Activity
} from "lucide-react";
import gsap from "gsap";

import truckImg from "../../assets/truck.jpg";

const Dashboard = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      pageRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }, []);

  return (
    <div
      ref={pageRef}
      className="h-screen w-full bg-[#f7f8f5] flex overflow-hidden pt-10"
    >
      {/* ================= SIDEBAR ================= */}
      <aside className="w-80 bg-white border-r px-4 py-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input
            className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm outline-none"
            placeholder="Search truck"
          />
        </div>

        <VehicleItem active status="IN TRANSIT" />
        <VehicleItem status="AVAILABLE" />
        <VehicleItem status="MAINTENANCE" />
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 overflow-y-auto">

        {/* HEADER */}
        <div className="px-8 pt-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Volvo FH16 — SDN-0278451
          </h1>

          <div className="mt-4 grid grid-cols-5 gap-5">
            <TopMetric label="Load" value="18.5 T" icon={Package} />
            <TopMetric label="Speed" value="75 km/h" icon={Gauge} />
            <TopMetric label="Fuel Used" value="210 L" icon={Fuel} />
            <TopMetric label="Trips" value="7" icon={Truck} />
            <TopMetric
              label="Earnings"
              value="₹18,200"
              icon={IndianRupee}
              highlight
            />
          </div>
        </div>

        {/* TRUCK VISUAL */}
        <div className="px-8 mt-6">
          <div className="bg-white rounded-xl p-6 shadow-sm relative">
            <img
              src={truckImg}
              alt="Truck"
              className="w-full max-w-4xl mx-auto select-none"
            />

            <div className="absolute bottom-4 right-6 text-xs bg-black/80 text-white px-3 py-1 rounded">
              Capacity Used: 78%
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <CargoOverlay />
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="px-8 py-6 grid grid-cols-3 gap-6">

          {/* OPERATION */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold mb-4">
              Trip Details
            </h3>
            <DetailRow label="Route" value="Delhi → Jaipur" icon={MapPin} />
            <DetailRow label="Distance" value="820 km" />
            <DetailRow label="ETA" value="12h 40m" />
            <DetailRow label="Status" value="On Time" />
          </div>

          {/* CARGO */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold mb-4">
              Cargo Summary
            </h3>
            <CargoRow id="CRG-096" weight="156 kg" status="Delivered" />
            <CargoRow id="CRG-097" weight="420 kg" status="In Transit" />
            <CargoRow id="CRG-098" weight="210 kg" status="Pending" />
          </div>

          {/* MAP */}
          <div className="bg-white rounded-xl shadow-sm flex flex-col items-center justify-center text-gray-400">
            <Activity className="w-6 h-6 mb-2" />
            Live Map Tracking
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;

/* ================= COMPONENTS ================= */

const VehicleItem = ({ active, status }) => {
  const statusColor = {
    AVAILABLE: "bg-green-100 text-green-700",
    "IN TRANSIT": "bg-blue-100 text-blue-700",
    MAINTENANCE: "bg-red-100 text-red-700"
  };

  return (
    <div
      className={`border rounded-lg p-3 cursor-pointer transition
        ${active ? "border-orange-400 bg-orange-50" : "hover:bg-gray-50"}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-gray-600" />
          <div>
            <p className="text-sm font-medium">Volvo FH16</p>
            <p className="text-xs text-gray-400">SDN-0278451</p>
          </div>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded ${statusColor[status]}`}
        >
          {status}
        </span>
      </div>
    </div>
  );
};

const TopMetric = ({ label, value, icon: Icon, highlight }) => (
  <div
    className={`rounded-xl p-4 shadow-sm flex items-center justify-between
      ${highlight ? "bg-orange-50" : "bg-white"}`}
  >
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
    <Icon className="w-6 h-6 text-orange-500" />
  </div>
);

const CargoOverlay = () => (
  <div className="grid grid-cols-6 gap-2 w-[60%]">
    {Array.from({ length: 12 }).map((_, i) => (
      <div
        key={i}
        className="h-10 border border-dashed rounded-md flex items-center justify-center"
      >
        <span className="w-2 h-2 bg-orange-400 rounded-full" />
      </div>
    ))}
  </div>
);

const DetailRow = ({ label, value, icon: Icon }) => (
  <div className="flex justify-between text-sm mb-3">
    <span className="text-gray-500 flex items-center gap-1">
      {Icon && <Icon className="w-4 h-4" />}
      {label}
    </span>
    <span className="font-medium">{value}</span>
  </div>
);

const CargoRow = ({ id, weight, status }) => {
  const statusColor = {
    Delivered: "text-green-600",
    "In Transit": "text-blue-600",
    Pending: "text-yellow-600"
  };

  return (
    <div className="flex justify-between text-sm py-2 border-b last:border-0">
      <span>{id}</span>
      <span className="text-gray-500">{weight}</span>
      <span className={statusColor[status]}>{status}</span>
    </div>
  );
};
