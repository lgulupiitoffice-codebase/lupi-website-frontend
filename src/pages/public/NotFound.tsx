import { motion } from "framer-motion";
import {
  Home,
  Search,
  ArrowLeft,
  Building2,
  FileText,
  HelpCircle,
  Sparkles,
  MapPin,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import LupiLogo from "@/assets/logos-webp/lupi_logo.webp";

export default function NotFound() {
  const navigate = useNavigate();

  const QuickLinks = [
    {
      title: "Home Page",
      path: "/",
      icon: Home,
      desc: "Return to municipal main portal",
    },
    {
      title: "Government",
      path: "/officials",
      icon: Building2,
      desc: "Officials & departments",
    },
    {
      title: "Citizen's Charter",
      path: "/services",
      icon: FileText,
      desc: "Services, permits & fees",
    },
    {
      title: "Help & Contact",
      path: "/contact",
      icon: HelpCircle,
      desc: "Reach out to LGU support",
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-linear-to-b from-slate-900 via-slate-950 to-emerald-950 text-slate-100 flex flex-col justify-between overflow-hidden selection:bg-emerald-500 selection:text-slate-950">
      {/* Background Decorative Mesh & Glow Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Branding */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={LupiLogo}
            alt="Municipality of Lupi Logo"
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-wide bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Municipality of Lupi
            </span>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">
              Camarines Sur
            </span>
          </div>
        </Link>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 backdrop-blur-md">
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          Official LGU Portal
        </span>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Error 404 — Page Not Found</span>
        </motion.div>

        {/* Hero 404 Visual Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-6"
        >
          <h1 className="text-7xl sm:text-9xl font-black tracking-widest text-transparent bg-clip-text bg-linear-to-b from-white via-slate-200 to-slate-600 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center opacity-10 blur-xl text-emerald-400 text-9xl font-black pointer-events-none">
            404
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 max-w-xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Lost Your Way?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed">
            The municipal page or public document you are looking for might have
            been moved, renamed, or is temporarily unavailable.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 w-full sm:w-auto"
        >
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span>Go Back</span>
          </button>

          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-950/50 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4 text-slate-950" />
            <span>Return to Homepage</span>
          </Link>
        </motion.div>

        {/* Helpful Popular Destinations Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 w-full text-left"
        >
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center mb-4">
            Or explore popular municipal destinations
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QuickLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  className="group p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 transition-all duration-200 backdrop-blur-md flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <Search className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-white/10 py-4 text-center text-xs text-slate-500">
        <p>© 2026 Municipality of Lupi, Camarines Sur. All rights reserved.</p>
      </footer>
    </div>
  );
}
