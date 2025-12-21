import { useEffect, useRef } from "react";
import gsap from "gsap";

const MetricsCard = ({ title, value, icon: Icon }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between hover:shadow-lg transition cursor-pointer"
      onMouseEnter={() =>
        gsap.to(cardRef.current, { scale: 1.03, duration: 0.3 })
      }
      onMouseLeave={() =>
        gsap.to(cardRef.current, { scale: 1, duration: 0.3 })
      }
    >
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-2xl font-semibold text-gray-800">{value}</h2>
      </div>

      <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-lg">
        {typeof Icon === "string" || typeof Icon === "number" ? (
          <span className="select-none">{Icon}</span>
        ) : Icon ? (
          <Icon className="w-5 h-5 text-gray-700" />
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </div>
    </div>
  );
};

export default MetricsCard;
