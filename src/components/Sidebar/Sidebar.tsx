import Logo from "@/assets/logos-webp/lupi_logo.webp";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaChevronRight, FaNewspaper} from "react-icons/fa6";
import { GiIsland } from "react-icons/gi";
import { Link, useLocation } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdLogout,
  MdOndemandVideo,
  MdDesignServices,
} from "react-icons/md";
import {
  FaRegCalendarAlt,
  FaUserFriends,
  FaToolbox,
  FaUsers,
} from "react-icons/fa";
import { LuBuilding2 } from "react-icons/lu";
import { RiCommunityFill } from "react-icons/ri";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  isDanger?: boolean;
}

const mainMenuItems: MenuItem[] = [
  {
    id: "1",
    label: "Dashboard",
    icon: <MdOutlineDashboard />,
    path: "/admin-dashboard",
  },
  {
    id: "2",
    label: "Events",
    icon: <FaRegCalendarAlt />,
    path: "/admin-event",
  },
  {
    id: "3",
    label: "News",
    icon: <FaNewspaper />,
    path: "/admin-news",
  },
  {
    id: "4",
    label: "Reels",
    icon: <MdOndemandVideo />,
    path: "/admin-reel",
  },
  {
    id: "5",
    label: "Services",
    icon: <MdDesignServices />,
    path: "/admin-service",
  },
  {
    id: "6",
    label: "Projects",
    icon: <LuBuilding2 />,
    path: "/admin-projects",
  },
  {
    id: "7",
    label: "Barangay",
    icon: <RiCommunityFill />,
    path: "/admin-barangay",
  },

  {
    id: "8",
    label: "Sanggunian",
    icon: <FaUsers />,
    path: "/admin-sanggunian",
  },
  {
    id: "9",
    label: "Employees",
    icon: <FaUserFriends />,
    path: "/admin-employees",
  },

  {
    id: "10",
    label: "Jobs",
    icon: <FaToolbox />,
    path: "/admin-jobs",
  },
  {
    id: "11",
    label: "Departments",
    icon: <LuBuilding2 />,
    path: "/admin-departments",
  },

   {
    id: "12",
    label: "Tourism",
    icon: <GiIsland />,
    path: "/admin-tourism",
  },
];
type SidebarProps = {
  openLogoutModal: () => void;
  openAccountModal: () => void;
};

export default function Sidebar({
  openLogoutModal,
  openAccountModal,
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isExpanded ? "260px" : "88px" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sticky top-0 h-screen background-emerald border-slate-200/80 flex flex-col z-50 shadow-xs select-none shrink-0"
    >
      {/* Header / Brand Logo Section */}
      <div className="h-20 flex items-center px-5 relative border-b border-slate-100/10">
        <div className="flex items-center gap-3.5 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 p-1 flex items-center justify-center shrink-0 shadow-xs">
            <img
              src={Logo}
              className="h-full w-full object-contain"
              alt="Lupi Logo"
            />
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="whitespace-nowrap flex flex-col"
              >
                <span className="font-bold text-sm text-slate-100 tracking-tight">
                  Progresibong Lupi
                </span>
                <span className="text-[11px] font-semibold text-emerald-300">
                  Website Management
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar Toggle Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          animate={{ rotate: isExpanded ? 180 : 0 }}
          className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-white border border-slate-200 hover:border-emerald-300 text-slate-600 hover:text-emerald-700 rounded-full flex items-center justify-center text-xs shadow-sm hover:shadow-md transition-all cursor-pointer z-50"
          aria-label="Toggle Navigation"
        >
          <FaChevronRight />
        </motion.button>
      </div>

      {/* Main Navigation Links - overflow-visible ensures tooltips do not clip */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-visible">
        {mainMenuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.id}
              to={item.path}
              className={`
                relative w-full flex items-center group rounded-xl transition-all duration-200
                ${isExpanded ? "px-3.5 py-2.5" : "justify-center py-3.5"}
                ${isActive ? "text-emerald-800 font-bold" : "text-slate-400 hover:text-slate-100 font-semibold"}
              `}
            >
              {/* Animated Active Route Highlight Pill */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-pill"
                  className="absolute inset-0 bg-emerald-50 border border-emerald-200/80 rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}

              {/* Menu Icon */}
              <div
                className={`relative z-10 text-lg transition-transform duration-200 ${
                  isActive
                    ? "text-emerald-700 scale-110"
                    : "text-slate-400 group-hover:text-slate-100 group-hover:scale-105"
                }`}
              >
                {item.icon}
              </div>

              {/* Menu Label */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="ml-3.5 text-xs whitespace-nowrap relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Tooltip on Collapsed Hover (Positioned absolute outside the sidebar boundary) */}
              {!isExpanded && (
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-sm border border-slate-700/60 rounded-lg text-xs font-semibold text-white opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile & Logout */}
      <div className="p-3 border-t border-slate-100/10 space-y-2">
        {/* Profile Card */}
        <button
          onClick={openAccountModal}
          className={`flex items-center p-2 w-full cursor-pointer rounded-xl bg-white/5 border border-white/10 shadow-xs ${
            isExpanded ? "" : "justify-center"
          }`}
        >
          <div className="relative w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 overflow-hidden shrink-0">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mark"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
          </div>

          {isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="ml-3 overflow-hidden flex flex-col"
            >
              <p className="text-xs font-bold text-slate-100 truncate leading-snug">
                Municipal Admin
              </p>
              <p className="text-[10px] text-emerald-300 font-medium truncate uppercase tracking-tight">
                System Administrator
              </p>
            </motion.div>
          )}
        </button>

        {/* Dedicated Logout Action */}
        <button
          onClick={openLogoutModal}
          className={`
            relative w-full flex items-center rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors duration-200 group border border-transparent hover:border-red-500/20
            ${isExpanded ? "px-3.5 py-2.5" : "justify-center py-3"}
          `}
        >
          <MdLogout className="text-xl shrink-0 group-hover:scale-110 transition-transform" />

          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="ml-3.5 text-xs font-bold whitespace-nowrap"
              >
                Logout Account
              </motion.span>
            )}
          </AnimatePresence>

          {!isExpanded && (
            <div className="absolute left-full ml-3 px-3 py-1.5 bg-red-950/95 backdrop-blur-sm border border-red-800 rounded-lg text-xs font-semibold text-red-100 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl">
              Logout
            </div>
          )}
        </button>
      </div>
    </motion.aside>
  );
}
