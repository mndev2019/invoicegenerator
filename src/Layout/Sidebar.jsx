import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Image/logo.png";

import {
  FaHome,
  FaUsers,
  FaFileInvoiceDollar,
  FaSyncAlt,
  FaCreditCard,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

const Sidebar = ({ closeSidebar }) => {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Users",
      path: "/users",
      icon: <FaUsers />,
    },
    {
      name: "Invoices",
      path: "/invoice-history",
      icon: <FaFileInvoiceDollar />,
    },
    // {
    //   name: "Renewals",
    //   path: "/renewals",
    //   icon: <FaSyncAlt />,
    // },
    // {
    //   name: "Payments",
    //   path: "/payments",
    //   icon: <FaCreditCard />,
    // },
    // {
    //   name: "Reports",
    //   path: "/reports",
    //   icon: <FaChartBar />,
    // },
    {
      name: "Settings",
      path: "/setting",
      icon: <FaCog />,
    },
  ];

  return (
    <aside className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#081028] via-[#0F1F4D] to-[#111827] text-white">

      {/* Animated Bubbles */}
      <div className="absolute inset-0 pointer-events-none">

        <span className="bubble bubble1"></span>
        <span className="bubble bubble2"></span>
        <span className="bubble bubble3"></span>
        <span className="bubble bubble4"></span>
        <span className="bubble bubble5"></span>
        <span className="bubble bubble6"></span>

      </div>

      {/* Mobile Header */}
      <div className="flex justify-between items-center px-4 py-4 border-b border-white/10 md:hidden relative z-10">
        <h2 className="font-semibold">Menu</h2>

        <button
          onClick={closeSidebar}
          className="text-2xl hover:rotate-90 duration-300"
        >
          ✕
        </button>
      </div>

      {/* Logo */}

      <div className="relative z-10 flex justify-center py-8 border-b border-white/10">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 shadow-xl">

          <img src={logo} className="h-12" alt="logo" />

        </div>

      </div>

      {/* Navigation */}

      <div className="relative z-10 mt-8 px-4">

        <ul className="space-y-3">

          {menus.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={closeSidebar}
                className={`group flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300

                ${
                  location.pathname === item.path
                    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_25px_rgba(59,130,246,.5)] scale-105"
                    : "hover:bg-white/10 hover:translate-x-2"
                }`}
              >
                <span
                  className={`text-xl transition-all duration-300

                  ${
                    location.pathname === item.path
                      ? "text-white"
                      : "text-cyan-300 group-hover:text-pink-400 group-hover:scale-125"
                  }`}
                >
                  {item.icon}
                </span>

                <span className="font-medium tracking-wide">
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>

      </div>

      {/* Bottom Card */}

      <div className="absolute bottom-6 left-4 right-4 z-10">

        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">

          <h3 className="text-cyan-300 font-semibold">
            Google Workspace
          </h3>

          <p className="text-xs text-gray-300 mt-2">
            Invoice & Renewal Management
          </p>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;