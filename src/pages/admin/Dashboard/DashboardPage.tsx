import { useState } from "react";
import { motion } from "framer-motion";
import {
  IoNotificationsSharp,
  IoCallOutline,
  IoCopyOutline,
  IoCheckmarkOutline,
} from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import {
  LuBuilding2,
  LuCompass,
  LuPhoneCall,
  LuTrendingUp,
  LuPlus,
  LuClock,
  LuChevronRight,
} from "react-icons/lu";
import Pattern from "@/assets/pattern/intersecting-waves-split-white.svg";
import useInOutAnimation from "@/hooks/useInOutAnimation";

interface MetricCard {
  title: string;
  value: number;
  change: string;
  icon: React.ReactNode;
  color: string;
  accentBg: string;
}

interface Hotline {
  name: string;
  number: string;
  department: string;
}

export default function DashboardPage() {
  const animate = useInOutAnimation();
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const metrics: MetricCard[] = [
    {
      title: "Total Announcements",
      value: 30,
      change: "+12% this month",
      icon: <FaRegCalendarAlt className="w-5 h-5" />,
      color: "text-emerald-700",
      accentBg: "bg-emerald-50 border-emerald-200/80",
    },
    {
      title: "Active Projects",
      value: 18,
      change: "+4 in progress",
      icon: <LuBuilding2 className="w-5 h-5" />,
      color: "text-teal-700",
      accentBg: "bg-teal-50 border-teal-200/80",
    },
    {
      title: "Job Vacancies",
      value: 12,
      change: "All active",
      icon: <LuCompass className="w-5 h-5" />,
      color: "text-cyan-700",
      accentBg: "bg-cyan-50 border-cyan-200/80",
    },
    {
      title: "Emergency Hotlines",
      value: 6,
      change: "24/7 Monitored",
      icon: <LuPhoneCall className="w-5 h-5" />,
      color: "text-amber-700",
      accentBg: "bg-amber-50 border-amber-200/80",
    },
  ];

  const hotlines: Hotline[] = [
    {
      name: "MDRRMO Lupi",
      number: "0912-345-6789",
      department: "Disaster Response",
    },
    {
      name: "Lupi PNP Station",
      number: "0998-765-4321",
      department: "Police Emergency",
    },
    {
      name: "Lupi Rural Health Unit",
      number: "(054) 881-1234",
      department: "Medical Hotline",
    },
  ];

  const recentActivities = [
    {
      action: "New Announcement Posted",
      target: "Coastal Clean-up Drive 2026",
      time: "10 mins ago",
    },
    {
      action: "Project Status Updated",
      target: "Bridge Improvement Barangay San Pedro",
      time: "2 hours ago",
    },
    {
      action: "Hotline Updated",
      target: "MDRRMO Secondary Line",
      time: "Yesterday",
    },
  ];

  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  return (
    <motion.div
      variants={animate.containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.1 }}
      className="w-full min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col gap-8"
    >
      {/* Header Bar */}
      <motion.div
        variants={animate.itemVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200"
      >
        <div>
          <h1 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900">
            Hi there,{" "}
            <span className="bg-linear-to-r from-emerald-700 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Admin!
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Welcome back to Lupi Municipal Administrative Control Center.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-emerald-700/20 active:scale-95 cursor-pointer">
            <LuPlus className="w-4 h-4 stroke-3" />
            <span>New Announcement</span>
          </button>
        </div>
      </motion.div>

      {/* Hero Banner with Emergency Hotlines */}
      <motion.div
        variants={animate.itemVariants}
        className="w-full relative rounded-3xl overflow-hidden bg-linear-to-br from-emerald-900 via-emerald-850 to-teal-900 shadow-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/10 border border-white/20 text-emerald-300 backdrop-blur-md">
              <IoNotificationsSharp className="text-2xl animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                Emergency Hotlines Overview
              </h2>
              <p className="text-xs text-emerald-100/80">
                Primary active lines broadcasted across public portals
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-400/30 text-xs font-semibold text-emerald-300 backdrop-blur-md w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            System Live
          </span>
        </div>

        {/* Hotline Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {hotlines.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 p-4 transition-all duration-300 flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-300">
                  {item.department}
                </span>
                <p className="text-sm font-bold text-white group-hover:text-emerald-100 transition-colors">
                  {item.name}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-emerald-50 font-mono">
                  <IoCallOutline className="text-emerald-300" />
                  <span>{item.number}</span>
                </div>
              </div>

              <button
                onClick={() => handleCopy(item.number)}
                title="Copy Number"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 text-white transition-all border border-white/20 cursor-pointer active:scale-95"
              >
                {copiedNumber === item.number ? (
                  <IoCheckmarkOutline className="w-4 h-4 text-emerald-300" />
                ) : (
                  <IoCopyOutline className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Decorative Overlay Pattern */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-50 mix-blend-overlay">
          <img
            src={Pattern}
            className="w-full object-cover -scale-y-100 h-32"
            alt="background overlay"
          />
        </div>
      </motion.div>

      {/* Metrics Cards Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((card, idx) => (
          <motion.div
            variants={animate.itemVariants}
            key={idx}
            className="group relative rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 p-5 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between h-44"
          >
            {/* Top row with icon & status badge */}
            <div className="flex items-center justify-between">
              <div
                className={`p-3 rounded-2xl border ${card.accentBg} ${card.color}`}
              >
                {card.icon}
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <LuTrendingUp className="w-3 h-3 text-emerald-600" />
                {card.change}
              </span>
            </div>

            {/* Bottom Info */}
            <div>
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-1">
                {card.value}
              </h3>
              <p className="text-xs font-semibold text-slate-500 group-hover:text-slate-700 transition-colors">
                {card.title}
              </p>
            </div>

            {/* Hover Accent Glow */}
            <div className="absolute inset-0 bg-linear-to-tr from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* Bottom Section: Recent Activity & Quick Operations */}
      <motion.div
        variants={animate.itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Recent Activity Log */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <LuClock className="text-emerald-700" />
              Recent System Activity
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Real-time Log
            </span>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-slate-800">
                    {act.action}
                  </span>
                  <span className="text-slate-500">{act.target}</span>
                </div>
                <span className="text-slate-400 text-[11px] font-mono">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Quick Links */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
          <h3 className="text-base font-bold text-slate-900 mb-4">
            Quick Shortcuts
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            <button className="w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-200 text-left text-xs font-semibold text-slate-700 hover:text-emerald-800 transition-colors flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2.5">
                <LuBuilding2 className="text-emerald-700 w-4 h-4" />
                <span>Manage Municipal Projects</span>
              </div>
              <LuChevronRight className="text-slate-400" />
            </button>

            <button className="w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-200 text-left text-xs font-semibold text-slate-700 hover:text-emerald-800 transition-colors flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2.5">
                <LuCompass className="text-emerald-700 w-4 h-4" />
                <span>Update Tourist Destinations</span>
              </div>
              <LuChevronRight className="text-slate-400" />
            </button>

            <button className="w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-200 text-left text-xs font-semibold text-slate-700 hover:text-emerald-800 transition-colors flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2.5">
                <LuPhoneCall className="text-emerald-700 w-4 h-4" />
                <span>Edit Emergency Hotline List</span>
              </div>
              <LuChevronRight className="text-slate-400" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
