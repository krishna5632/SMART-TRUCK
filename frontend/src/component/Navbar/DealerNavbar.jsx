import { NavLink, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../component/context/authSlice";

const DealerNavbar = () => {
  const dispatch = useDispatch();

  const navClass = ({ isActive }) =>
    isActive
      ? "text-black font-semibold text-sm"
      : "text-gray-800 hover:text-black text-sm font-medium transition";

  return (
    <nav
      className="
        w-full fixed top-0 z-50
        bg-white/30
        backdrop-blur-xl
        border-b border-white/20
        shadow-sm
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/dealer/dashboard"
            className="text-xl font-bold tracking-wide text-black"
          >
            SHIPMENT | Dealer
          </Link>

          {/* LINKS */}
          <div className="flex items-center gap-6">

            <NavLink to="/dealer/dashboard" className={navClass}>
              Dashboard
            </NavLink>

            <NavLink to="/dealer/trucks" className={navClass}>
              Trucks
            </NavLink>

            <NavLink to="/dealer/bookings" className={navClass}>
              Bookings
            </NavLink>

            <NavLink to="/dealer/trips" className={navClass}>
              Trips
            </NavLink>

            <NavLink to="/dealer/analytics" className={navClass}>
              Analytics
            </NavLink>

            {/* LOGOUT BUTTON */}
            <button
              onClick={() => dispatch(logout())}
              className="
                px-5 py-2
                text-sm font-medium
                text-white
                bg-black/90
                backdrop-blur
                rounded-lg
                hover:bg-black
                transition
              "
            >
              Logout
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default DealerNavbar;
