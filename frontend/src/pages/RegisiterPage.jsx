import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bgImage from "../assets/landing-bg.png";
import api from "../utils/axios";

const TRUCK_OPTIONS = [
  "MINI_TRUCK",
  "14FT_TRUCK",
  "20FT_TRUCK",
  "32FT_TRUCK",
  "CONTAINER_TRUCK",
  "REFRIGERATED_TRUCK",
  "TANKER",
  "TRAILER"
];

const SERVICE_AREA_OPTIONS = [
  "DELHI",
  "MUMBAI",
  "BENGALURU",
  "CHENNAI",
  "KOLKATA",
  "HYDERABAD",
  "PUNE",
  "AHMEDABAD"
];

const Register = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [warehouseDetails, setWarehouseDetails] = useState({
    companyName: "",
    managerName: "",
    location: ""
  });

  const [dealerDetails, setDealerDetails] = useState({
    truckTypes: [],
    serviceAreas: []
  });

  const [showServiceDropdown, setShowServiceDropdown] = useState(false);

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !role) {
      return setError("Please fill all required fields");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("role", role);

      if (profilePhoto) {
        formData.append("profilePhoto", profilePhoto);
      }

      if (role === "WAREHOUSE") {
        formData.append("warehouseDetails", JSON.stringify(warehouseDetails));
      }

      if (role === "DEALER") {
        formData.append(
          "dealerDetails",
          JSON.stringify({
            truckTypes: dealerDetails.truckTypes,
            serviceAreas: dealerDetails.serviceAreas
          })
        );
      }

      await api.post("/user/register", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center pt-24"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

        {/* LEFT TEXT */}
        <div className="hidden lg:block text-white">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            JOIN SHIPMENT <br /> SHIP SMARTER
          </h1>
          <p className="text-lg text-gray-200 max-w-md">
            Register as a warehouse or dealer and optimize logistics with
            intelligent truck matching.
          </p>
        </div>

        {/* REGISTER CARD */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[420px] bg-white/25 backdrop-blur-xl rounded-2xl p-6 shadow-2xl text-white">

            <h2 className="text-2xl font-bold text-center mb-5">Register</h2>

            {error && (
              <p className="text-sm text-red-400 text-center mb-2">{error}</p>
            )}

            <form className="space-y-3" onSubmit={handleSubmit}>

              <input
                className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                placeholder="Username"
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
              >
                <option value="">Select Role</option>
                <option value="WAREHOUSE">Warehouse</option>
                <option value="DEALER">Dealer</option>
              </select>

              {/* ✅ WAREHOUSE FIELDS (FIXED) */}
              {role === "WAREHOUSE" && (
                <>
                  <input
                    placeholder="Company Name"
                    className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                    onChange={(e) =>
                      setWarehouseDetails({
                        ...warehouseDetails,
                        companyName: e.target.value
                      })
                    }
                  />

                  <input
                    placeholder="Manager Name"
                    className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                    onChange={(e) =>
                      setWarehouseDetails({
                        ...warehouseDetails,
                        managerName: e.target.value
                      })
                    }
                  />

                  <input
                    placeholder="City / State"
                    className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                    onChange={(e) =>
                      setWarehouseDetails({
                        ...warehouseDetails,
                        location: e.target.value
                      })
                    }
                  />
                </>
              )}

              {/* DEALER FIELDS */}
              {role === "DEALER" && (
                <>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {TRUCK_OPTIONS.map((truck) => (
                      <label key={truck} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={dealerDetails.truckTypes.includes(truck)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setDealerDetails((prev) => ({
                              ...prev,
                              truckTypes: checked
                                ? [...prev.truckTypes, truck]
                                : prev.truckTypes.filter(t => t !== truck)
                            }));
                          }}
                        />
                        {truck.replace("_", " ")}
                      </label>
                    ))}
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                      className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none bg-white text-left"
                    >
                      {dealerDetails.serviceAreas.length > 0
                        ? dealerDetails.serviceAreas.join(", ")
                        : "Select Service Areas"}
                    </button>

                    {showServiceDropdown && (
                      <div className="absolute z-20 mt-1 w-full bg-white rounded-lg shadow-lg p-3 text-black max-h-40 overflow-y-auto">
                        {SERVICE_AREA_OPTIONS.map((area) => (
                          <label key={area} className="flex items-center gap-2 text-sm mb-1">
                            <input
                              type="checkbox"
                              checked={dealerDetails.serviceAreas.includes(area)}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setDealerDetails((prev) => ({
                                  ...prev,
                                  serviceAreas: checked
                                    ? [...prev.serviceAreas, area]
                                    : prev.serviceAreas.filter(a => a !== area)
                                }));
                              }}
                            />
                            {area}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Confirm"
                  className="w-full px-4 py-2.5 rounded-lg text-black text-sm outline-none"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <input
                type="file"
                onChange={(e) => setProfilePhoto(e.target.files[0])}
                className="w-full text-sm text-white file:bg-white file:text-black file:border-0 file:px-3 file:py-1.5 file:rounded-md"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 bg-black hover:bg-gray-900 text-white font-semibold py-2.5 rounded-lg transition"
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </form>

            <p className="text-sm text-center text-gray-200 mt-5">
              Already have an account?{" "}
              <Link to="/login" className="text-black font-semibold">
                Sign In
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
