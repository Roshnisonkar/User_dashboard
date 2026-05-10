
import {
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaChartPie,
  FaUserShield,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaChartPie />,
      active: true,
    },
    {
      name: "Users",
      path: "/users",
      icon: <FaUsers />,
    },
    {
      name: "Admins",
      icon: <FaUserShield />,
    },
    {
      name: "Messages",
      icon: <FaEnvelope />,
    },
    {
      name: "Settings",
      icon: <FaCog />,
    },
    {
      name: "Logout",
      icon: <FaSignOutAlt />,
    },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
    fixed lg:static top-0 left-0 z-50
    h-screen overflow-hidden w-[290px]
    bg-[#0F172A]
    flex flex-col
    transition-all duration-300
    border-r border-white/5
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
      >
        {/* Top */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/5">
          <div>
            <h1 className="text-3xl font-black tracking-wide text-white">
              Admin<span className="text-red-500">X</span>
            </h1>

            <p className="text-xs text-slate-400 mt-1">USER MANAGEMENT</p>
          </div>

          <button
            className="lg:hidden text-slate-400"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Profile Card */}
        <div className="px-5 py-6">
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-3xl p-[1px]">
            <div className="bg-[#111827] rounded-3xl p-4 flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/100"
                alt="profile"
                className="w-14 h-14 rounded-2xl object-cover"
              />

              <div>
                <h3 className="text-white font-semibold text-lg">Roshni</h3>

                <p className="text-sm text-slate-400">Frontend Developer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 overflow-y-auto custom-scroll">
          <p className="text-xs uppercase text-slate-500 tracking-[3px] px-3 mb-4">
            Navigation
          </p>

          <div className="space-y-2">
            {menuItems.map((item, index) => (
              <NavLink
                to={item.path || "#"}
                key={index}
                className={({ isActive }) =>
                  `
                  relative
                  w-full
                  flex items-center gap-3
                  px-4 py-3
                  rounded-2xl
                  transition-all duration-300
                  group
                  ${
                    isActive
                      ? "bg-white/5 border border-red-500/30"
                      : "border border-transparent hover:bg-white/5"
                  }
                `
                }
              >
                {" "}
                {item.active && (
                  <div className="absolute right-4 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
                )}
                {/* Icon */}
                <div
                  className={`
                    w-11 h-11
                    rounded-2xl
                    flex items-center justify-center cursor-pointer
                    text-lg
                    transition-all duration-300
                    ${
                      item.active
                        ? "bg-red-500/15 text-red-500 border border-red-500/30"
                        : "bg-white/5 text-slate-400 group-hover:text-red-400"
                    }
                `}
                >
                  {item.icon}
                </div>
                {/* Text */}
                <div className="flex flex-col items-start">
                  <span
                    className={`
                    text-sm font-semibold tracking-wide
                    transition-all duration-300
                    ${item.active ? "text-white" : "text-slate-300 group-hover:text-white"}
                  `}
                  >
                    {item.name}
                  </span>

                  <span
                    className={`
                    text-[11px]
                    ${item.active ? "text-red-400" : "text-slate-500"}
                  `}
                  >
                    Manage {item.name}
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
