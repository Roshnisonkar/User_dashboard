
import {
  FaBars,
  FaBell,
  FaSearch,
} from "react-icons/fa";

const Header = ({ setSidebarOpen }) => {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 md:px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars size={20} />
        </button>

        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
          Dashboard
        </h2>
      </div>

      <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-80">
        <FaSearch
          size={14}
          className="text-gray-500"
        />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none px-2 w-full text-sm"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="relative">
          <FaBell
            size={18}
            className="text-gray-700"
          />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </header>
  );
};

export default Header;