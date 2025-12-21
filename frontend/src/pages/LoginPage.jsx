import { Chrome } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";

import axios from "../utils/axios";
import { loginSuccess } from "../component/context/authSlice.js";

import bgImage from "../assets/landing-bg.png";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ================= LOGIN ================= */
  const handleLogin = async () => {
    setError("");

    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("/user/login", {
        email: formData.email,
        password: formData.password
      });

      const user = res.data.data.user;

      // Save user in Redux
      dispatch(loginSuccess(user));

      // Role-based redirect
      if (user.role === "WAREHOUSE") {
        navigate("/warehouse/dashboard");
      } else if (user.role === "DEALER") {
        navigate("/dealer/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative flex items-center justify-center px-6"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT TEXT */}
        <div className="hidden lg:block text-white">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            MOVE SMART. <br />
            SHIP BETTER.
          </h1>
          <p className="text-lg text-white/80 max-w-md mb-6">
            Shipment helps warehouses and dealers optimize logistics,
            reduce costs, and lower emissions.
          </p>
          <p className="text-sm text-white/70">
            Smart trucks. Greener future.
          </p>
        </div>

        {/* LOGIN CARD */}
        <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md mx-auto shadow-2xl border border-white/30">

          <h2 className="text-2xl font-semibold text-white text-center">
            Welcome back
          </h2>

          <p className="mt-2 text-sm text-white/80 text-center">
            Login to your Shipment account
          </p>

          {/* ERROR */}
          {error && (
            <p className="mt-4 text-sm text-red-300 text-center">
              {error}
            </p>
          )}

          {/* FORM */}
          <div className="mt-8 space-y-4">

            <div>
              <label className="text-xs text-white/80">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="text-xs text-white/80">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="****"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl text-sm font-medium hover:bg-gray-900 transition disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </div>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="px-3 text-xs text-white/70">OR</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          {/* GOOGLE LOGIN (future) */}
          <button className="w-full flex items-center justify-center gap-2 bg-white/90 py-3 rounded-xl text-sm font-medium hover:bg-white transition">
            <Chrome size={16} />
            Sign in with Google
          </button>

          <p className="mt-6 text-xs text-center text-white/80">
            New to Shipment?{" "}
            <Link to="/register" className="underline font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
