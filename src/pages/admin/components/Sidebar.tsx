import Logo from "@/assets/logos-webp/lupi_logo.webp";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom"; // Use "next/link" if using Next.js
import { MdOutlineDashboard } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LuBuilding2 } from "react-icons/lu";
import { RiCommunityFill } from "react-icons/ri";
import { FaBuildingUser } from "react-icons/fa6";
import { FaUserFriends } from "react-icons/fa";
import { GrServices } from "react-icons/gr";
import { FaToolbox } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
// 1. Added 'path' to the menu items
const menuItems = [
  {
    id: "1",
    label: "Dashboard",
    icon: <MdOutlineDashboard />,
    path: "/admin-dashboard",
  },
  {
    id: "2",
    label: "Announcements",
    icon: <FaRegCalendarAlt />,
    path: "/admin-announcement",
  },

  {
    id: "3",
    label: "Projects",
    icon: <LuBuilding2 />,
    path: "/admin-projects",
  },
  {
    id: "4",
    label: "Barangay",
    icon: <RiCommunityFill />,
    path: "/admin-barangay",
  },
  {
    id: "5",
    label: "Officials",
    icon: <FaBuildingUser />,
    path: "/admin-officials",
  },
  {
    id: "6",
    label: "Sanggunian",
    icon: <FaUsers />,
    path: "/admin-sanggunian",
  },
  {
    id: "7",
    label: "Employees",
    icon: <FaUserFriends />,
    path: "/admin-employees",
  },
  {
    id: "8",
    label: "Services",
    icon: <GrServices />,
    path: "/admin-services",
  },
  {
    id: "9",
    label: "Jobs",
    icon: <FaToolbox />,
    path: "/admin-jobs",
  },

  {
    id: "10",
    label: "Logout",
    icon: <MdLogout />,
    path: "/",
  },
];

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation(); // Detects current URL to highlight active tab

  return (
    <motion.aside
      initial={false}
      animate={{ width: isExpanded ? "260px" : "90px" }}
      className="h-screen bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-950 border-r  border-white/5 flex flex-col z-50 transition-all ease-[cubic-bezier(0.175,0.885,0.32,1.275)]"
    >
      {/* --- Header / Toggle Section --- */}
      <div className="h-20 flex items-center px-6 mb-8 relative">
        <div className="flex items-center gap-4 overflow-hidden">
          <div className="w-10 h-10 rounded-lg  flex items-center justify-center shrink-0">
            <img src={Logo} className="h-10 w-10 object-contain" alt="Logo" />
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className=" tracking-tight text-white whitespace-nowrap flex flex-col"
              >
                <span className="poppins-bold text-md">Progresibong Lupi</span>
                <span className="text-xs text-slate-400 poppins-regular">
                  Website Management
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          animate={{ rotate: isExpanded ? 180 : 0 }}
          className="absolute -right-3 top-1/2 cursor-pointer -translate-y-1/2 w-6 h-6 bg-emerald-950 border border-white/10 rounded-full flex items-center justify-center text-[10px] text-zinc-400 hover:text-white hover:border-white/30 transition-colors z-50"
        >
          <FaChevronRight />
        </motion.button>
      </div>

      {/* --- 2. Navigation Items (Using Links) --- */}
      <nav className="flex-1 px-3 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.id}
              to={item.path}
              className={`
                relative w-full flex items-center group rounded-xl transition-all duration-300
                ${isExpanded ? "px-4 py-3" : "justify-center py-4"}
                ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-300"}
              `}
            >
              {/* Active Highlight Background */}
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/10 border border-white/5 rounded-xl z-0"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 text-lg transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`}
              >
                {item.icon}
              </div>

              {/* Label */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="ml-4 font-medium text-sm whitespace-nowrap relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Tooltip (only when collapsed) */}
              {!isExpanded && (
                <div className="absolute left-16 px-2 py-1 bg-zinc-900 border border-white/10 rounded-md text-[10px] text-white opacity-0 group-hover:opacity-100 -translate-x-2.5 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* --- 3. Footer / User Section --- */}
      <div className="p-4 mt-auto border-t border-white/5 bg-white/2">
        <div
          className={`flex items-center ${isExpanded ? "px-2" : "justify-center"}`}
        >
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mark"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="ml-3 overflow-hidden"
            >
              <p className="text-xs font-bold text-white truncate">Admin</p>
              <p className="text-[10px] text-zinc-500 truncate uppercase tracking-tighter">
                System Admin
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="absolute top-0 right-0 w-px h-full bg-linear-to-b from-transparent via-emerald-500/20 to-transparent" />
    </motion.aside>
  );
}
