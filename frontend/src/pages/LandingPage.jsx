import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";

import warehouseImg from "../assets/Logistics-amico.svg";
import routeImg from "../assets/route.svg";
import analyticsImg from "../assets/analytics.svg";
import landingBg from "../assets/LandingPagePhoto.jpeg";

/* ================= CURSOR WAVE ================= */
function CursorWave() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const y = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (window.innerWidth < 1024) return;

    const move = (e) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      animate={{ scale: [0.6, 1.3, 1.8], opacity: [0.12, 0.06, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
      className="pointer-events-none fixed top-0 left-0 w-[420px] h-[420px] rounded-full border border-white/20 z-10"
    />
  );
}

/* ================= LANDING ================= */
export default function Landing() {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 300], [0, -60]);

  return (
    <div
      className="relative w-screen min-h-screen text-white overflow-x-hidden"
      style={{
        backgroundImage: `url(${landingBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* CURSOR WAVE */}
      <div className="hidden lg:block">
        <CursorWave />
      </div>

      {/* ================= HERO ================= */}
      <section className="relative z-20 min-h-screen flex items-center">
        <motion.div
          style={{ y: textY }}
          className="max-w-7xl mx-auto px-6 w-full"
        >
          {/* CENTER CONTENT */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Smarter Truck Loading. <br />
              Lower Costs. Lower Emissions.
            </h1>

            <p className="text-white/85 text-lg mb-8">
              An intelligent logistics platform that matches warehouse shipments
              with best-fit trucks to maximize capacity utilization, reduce empty
              runs, and cut CO₂ emissions
            </p>

            <div className="flex justify-center gap-4 mb-16">
              <Link
                to="/register"
                className="bg-black text-white px-8 py-4 rounded-xl font-medium hover:bg-gray-900"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 rounded-xl border border-white/40 hover:bg-white/10"
              >
                View Demo
              </Link>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 max-w-6xl mx-auto text-center">
            <Stat value="90%" label="Avg Truck Utilization" />
            <Stat value="30%" label="Empty Run Reduction" />
            <Stat value="25%" label="Fuel Cost Savings" />
            <div>
              <div className="text-4xl font-bold">🌱</div>
              <p className="text-white/70 mt-2">Lower CO₂ Emissions</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="relative z-20 py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            How Shipment Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Feature
              img={warehouseImg}
              title="Upload Shipment"
              desc="Enter shipment details easily."
            />
            <Feature
              img={routeImg}
              title="Smart Matching"
              desc="AI finds the best-fit truck."
            />
            <Feature
              img={analyticsImg}
              title="Track & Analyze"
              desc="Monitor cost & CO₂ savings."
            />
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative z-20 py-28 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Optimize Logistics. Reduce Emissions.
        </h2>

        <p className="text-white/70 max-w-2xl mx-auto mb-10">
          Join warehouses and truck dealers using Shipment to move smarter.
        </p>

        <Link
          to="/register"
          className="bg-white text-black px-10 py-4 rounded-xl font-semibold hover:bg-gray-200"
        >
          Start Free
        </Link>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-20 bg-black/80 backdrop-blur-xl border-t border-white/10">
        <div className="text-center py-6 text-xs text-white/60">
          © 2025 Shipment. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function Feature({ img, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-center hover:-translate-y-2 transition"
    >
      <img src={img} alt={title} className="h-24 mx-auto mb-6 grayscale" />
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-white/70 text-sm">{desc}</p>
    </motion.div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="text-4xl font-bold">{value}</div>
      <p className="text-white/70 mt-2">{label}</p>
    </div>
  );
}
