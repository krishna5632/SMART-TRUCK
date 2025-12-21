import { useEffect, useRef, useState } from "react";
import axios from "../../utils/axios";
import {
  Truck,
  Leaf,
  IndianRupee,
  Gauge,
  CheckCircle
} from "lucide-react";
import gsap from "gsap";

const OptimizeCard = ({
  shipmentId,
  fullOptions = [],
  pooledOptions = [],
  onBooked
}) => {
  const [loading, setLoading] = useState(false);
  const cardsRef = useRef([]);

  /* ================= GSAP ================= */
  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
      }
    );
  }, []);

  /* ================= BOOK ================= */
  const book = async (type, id) => {
    setLoading(true);

    await axios.post(`/bookings/${shipmentId}`, {
      optionType: type,
      ...(type === "FULL_TRUCK"
        ? { truckId: id }
        : { bookingId: id })
    });

    onBooked();
  };

  /* ================= CARD ================= */
  const JobStyleCard = ({
    best,
    title,
    badge,
    price,
    location,
    onClick,
    btnText,
    children
  }) => (
    <div
      className={`relative bg-white rounded-2xl p-5 border
        shadow-sm hover:shadow-md transition
        ${best ? "border-green-500" : "border-gray-200"}
      `}
    >
      {/* Top right badge */}
      {badge && (
        <span className="absolute top-4 right-4 text-xs bg-gray-100 px-2 py-0.5 rounded-md">
          {badge}
        </span>
      )}

      {/* Best */}
      {best && (
        <span className="absolute top-4 left-4 flex items-center gap-1 text-xs font-semibold text-green-600">
          <CheckCircle className="w-4 h-4" />
          Best
        </span>
      )}

      {/* Title */}
      <h3 className="mt-6 text-sm font-semibold text-gray-800">
        {title}
      </h3>

      {/* Meta */}
      <p className="text-xs text-gray-500 mt-1">
        {location}
      </p>

      {/* Details */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        {children}
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-800">
          {price}
        </div>

        <button
          disabled={loading}
          onClick={onClick}
          className="px-4 py-1.5 text-xs rounded-md bg-black text-white hover:bg-gray-800 transition"
        >
          {btnText}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-14">

      {/* ================= FULL TRUCK ================= */}
      {fullOptions.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-6">
            🚚 Full Truck Options
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fullOptions.map((opt, idx) => (
              <div
                key={opt.truckId}
                ref={(el) => el && cardsRef.current.push(el)}
              >
                <JobStyleCard
                  best={idx === 0}
                  title={`Truck ${opt.truckNumber}`}
                  badge="Full Load"
                  location="Warehouse → Destination"
                  price={`₹${opt.costPerKm} / km`}
                  btnText="Book Now"
                  onClick={() =>
                    book("FULL_TRUCK", opt.truckId)
                  }
                >
                  <p className="flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    Utilization: <b>{opt.utilization}%</b>
                  </p>

                  <p className="flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-green-600" />
                    CO₂: {opt.co2PerKm} g/km
                  </p>
                </JobStyleCard>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= POOLING ================= */}
      {pooledOptions.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-6">
            ♻️ Pooling Options
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pooledOptions.map((opt, idx) => (
              <div
                key={opt.bookingId}
                ref={(el) => el && cardsRef.current.push(el)}
              >
                <JobStyleCard
                  best={idx === 0}
                  title={`Truck ${opt.truckNumber}`}
                  badge="Pooling"
                  location="Shared Route"
                  price={`₹${opt.costPerKm} / km`}
                  btnText="Join Pool"
                  onClick={() =>
                    book("POOLING", opt.bookingId)
                  }
                >
                  <p className="flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    After Pooling:{" "}
                    <b>{opt.utilizationAfterPooling}%</b>
                  </p>

                  <p className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4" />
                    Remaining: {opt.remainingVolume} m³
                  </p>
                </JobStyleCard>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default OptimizeCard;
