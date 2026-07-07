import { FaBars, FaBell, FaSearch } from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi2";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 border-b border-white/40 shadow-sm">

      <div className="flex items-center justify-between px-8 py-4">

        {/* Left */}

        <div className="flex items-center gap-4">

          <button
            onClick={toggleSidebar}
            className="lg:hidden text-2xl"
          >
            <FaBars />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Dashboard
            </h1>

            <p className="text-gray-500 text-sm">
              Welcome back 👋
            </p>
          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div className="hidden md:flex items-center bg-white rounded-xl px-4 py-2 shadow-md">

            <FaSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="ml-3 outline-none bg-transparent"
            />

          </div>

          {/* Notification */}

          <div className="relative">

            <button className="bg-white p-3 rounded-xl shadow-md hover:scale-105 duration-300">

              <FaBell />

            </button>

            <span className="absolute -top-1 -right-1 bg-red-500 h-3 w-3 rounded-full"></span>

          </div>

          {/* User */}

          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-md">

            <HiOutlineUserCircle className="text-4xl text-indigo-600" />

            <div className="hidden md:block">

              <h3 className="font-semibold">Admin</h3>

              <p className="text-xs text-gray-500">
                Super Admin
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;