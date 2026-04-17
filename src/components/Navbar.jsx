import { NavLink } from "react-router-dom";
import { Home, Clock, BarChart } from "lucide-react";

const Navbar = () => {
  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-green-900 text-white"
        : "text-gray-600 hover:bg-gray-200"
    }`;

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-8">
      
      {/* LEFT — Logo */}
      <div className="flex-1">
        <h1 className="text-xl font-bold">
          Keen<span className="text-green-600">Keeper</span>
        </h1>
      </div>

      {/* RIGHT — Desktop Menu */}
      <div className="hidden md:flex gap-2">
        <NavLink to="/" className={navLinkStyle}>
          <Home size={18} />
          Home
        </NavLink>

        <NavLink to="/timeline" className={navLinkStyle}>
          <Clock size={18} />
          Timeline
        </NavLink>

        <NavLink to="/stats" className={navLinkStyle}>
          <BarChart size={18} />
          Stats
        </NavLink>
      </div>

      {/* MOBILE MENU */}
      <div className="md:hidden dropdown dropdown-end">
        <label tabIndex={0} className="btn btn-ghost">
          ☰
        </label>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-40"
        >
          <li>
            <NavLink to="/" className={navLinkStyle}>
              <Home size={16} />
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/timeline" className={navLinkStyle}>
              <Clock size={16} />
              Timeline
            </NavLink>
          </li>
          <li>
            <NavLink to="/stats" className={navLinkStyle}>
              <BarChart size={16} />
              Stats
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;