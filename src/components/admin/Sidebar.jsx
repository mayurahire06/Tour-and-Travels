import { NavLink } from "react-router-dom";
import { FaChartBar, FaUsers, FaSuitcase, FaMoneyBillWave } from "react-icons/fa";

export default function Sidebar() {
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { to: "/users", label: "Users", icon: <FaUsers /> },
    { to: "/bookings", label: "Bookings", icon: <FaSuitcase /> },
    { to: "/finance", label: "Finance", icon: <FaMoneyBillWave /> },
  ];

  return (
    <aside className="h-screen w-64 bg-gray-900 text-white fixed left-0 top-0 flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-gray-700">Admin Panel</div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition ${
                isActive ? "bg-blue-600" : "hover:bg-gray-800"
              }`
            }
          >
            {link.icon} {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
