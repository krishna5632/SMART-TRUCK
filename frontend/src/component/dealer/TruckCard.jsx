import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import axios from "../../utils/axios";
import { Pencil, Trash2, MapPin, Truck, IndianRupee, Leaf } from "lucide-react";

const statusStyles = {
  AVAILABLE: "bg-green-100 text-green-700",
  BOOKED: "bg-yellow-100 text-yellow-700",
  EN_ROUTE: "bg-blue-100 text-blue-700"
};

const TruckCard = ({ truck, index, refresh }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        delay: index * 0.07,
        ease: "power3.out"
      }
    );
  }, [index]);

  const handleDelete = async () => {
    if (!confirm("Delete this truck?")) return;
    await axios.delete(`/trucks/${truck._id}`);
    refresh();
  };

  return (
    <div
      ref={cardRef}
      className="bg-white border rounded-2xl shadow-sm p-6 transition hover:shadow-lg"
    >
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Truck Number
          </p>
          <h3 className="text-lg font-semibold text-gray-900">
            {truck.truckNumber}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[truck.status]}`}
          >
            {truck.status}
          </span>

          <Link
            to={`/dealer/trucks/edit/${truck._id}`}
            className="p-1.5 rounded-md hover:bg-gray-100"
            title="Edit Truck"
          >
            <Pencil className="w-4 h-4 text-gray-600" />
          </Link>

          <button
            onClick={handleDelete}
            className="p-1.5 rounded-md hover:bg-red-50"
            title="Delete Truck"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>

      {/* ================= MAIN INFO ================= */}
      <div className="space-y-2 text-sm text-gray-700">
        <p className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-gray-500" />
          <span className="font-medium">Type:</span>
          {truck.truckType.replaceAll("_", " ")}
        </p>

        <p className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="font-medium">Location:</span>
          {truck.currentLocation}
        </p>

        <p>
          <span className="font-medium">Capacity:</span>{" "}
          {truck.maxWeight} kg • {truck.maxVolume} m³
        </p>
      </div>

      {/* ================= ROUTE COVERAGE ================= */}
      {truck.routeCoverage?.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-gray-400 mb-1">
            Route Coverage
          </p>
          <div className="flex flex-wrap gap-2">
            {truck.routeCoverage.map((route, i) => (
              <span
                key={i}
                className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-700"
              >
                {route}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ================= COST & EMISSIONS ================= */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <IndianRupee className="w-4 h-4 mx-auto text-gray-500 mb-1" />
          <p className="text-xs text-gray-400">Cost / km</p>
          <p className="font-semibold text-gray-900">
            ₹{truck.costPerKm}
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <Leaf className="w-4 h-4 mx-auto text-green-600 mb-1" />
          <p className="text-xs text-gray-400">CO₂ / km</p>
          <p className="font-semibold text-gray-900">
            {truck.co2PerKm} kg
          </p>
        </div>
      </div>

      {/* ================= ANALYTICS ================= */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">Total Trips</p>
          <p className="font-semibold text-gray-900">
            {truck.totalTrips}
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">CO₂ Saved</p>
          <p className="font-semibold text-gray-900">
            {truck.totalCo2Saved} kg
          </p>
        </div>
      </div>

      {/* ================= ACTION BUTTON ================= */}
      <Link
        to={`/dealer/trucks/${truck._id}`}
        className="block mt-6 text-center px-4 py-2 text-sm rounded-lg border text-gray-700 hover:bg-gray-100 transition"
      >
        View Details
      </Link>
    </div>
  );
};

export default TruckCard;
