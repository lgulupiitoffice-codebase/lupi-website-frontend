import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  ShieldAlert,
  HeartPulse,
  Flame,
  Siren,
  Building2,
  Search,
} from "lucide-react";
import HotlineCard from "./components/HotlineCard";

export default function Hotlines() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  // Copy to Clipboard Handler
  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  // LGU Hotline Data
  const hotlines = [
    {
      id: "mdrrmo-1",
      name: "MDRRMO Rescue Hotline",
      agency: "Municipal Disaster Risk Reduction & Management Office",
      number: "0909-8214054",
      altNumber: "N/A",
      category: "Disaster & Emergency",
      icon: ShieldAlert,
      theme: "emerald",
      badge: "24/7 Available",
      description:
        "For immediate flood response, typhoon advisories, vehicular accidents, and evacuation assistance.",
    },
   
    {
      id: "police-1",
      name: "Lupi Municipal Police Station",
      agency: "Philippine National Police (PNP)",
      number: "0998-598-5973",
      altNumber: "N/A",
      category: "Police & Security",
      icon: Siren,
      theme: "slate",
      badge: "Law Enforcement",
      description:
        "For crime reporting, police assistance, security concerns, and immediate law enforcement response.",
    },
    {
      id: "bfp-1",
      name: "Bureau of Fire Protection (BFP)",
      agency: "Lupi Fire Station",
      number: "0906-706-6481",
      altNumber: "N/A",
      category: "Fire & Safety",
      icon: Flame,
      theme: "amber",
      badge: "Fire Emergency",
      description:
        "For fire incidents, hazardous material emergencies, and structural safety inspections.",
    },
   
    
  ];

  // Category Filter List
  const categories = [
    { key: "all", label: "All Hotlines" },
    { key: "Disaster & Emergency", label: "MDRRMO & Rescue" },
    { key: "Health & Medical", label: "RHU & Ambulance" },
    { key: "Police & Security", label: "Police Station" },
    { key: "Fire & Safety", label: "BFP Fire Station" },
    { key: "LGU Services", label: "Municipal Hall" },
  ];

  // Filter Logic
  const filteredHotlines = hotlines.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.agency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.number.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="hotlines"
      className="relative min-h-screen w-full bg-slate-50 py-20 lg:py-28 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden text-slate-900"
    >
      {/* Subtle Vertical Guidelines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-6 opacity-30 z-0">
        <div className="w-px h-full bg-linear-to-b from-slate-200 via-slate-300 to-transparent" />
        <div className="w-px h-full bg-linear-to-b from-slate-200 via-slate-300 to-transparent" />
        <div className="w-px h-full bg-linear-to-b from-slate-200 via-slate-300 to-transparent" />
        <div className="w-px h-full bg-linear-to-b from-slate-200 via-slate-300 to-transparent" />
      </div>

      {/* Background Soft Orbs */}
      <div className="absolute top-10 left-1/3 w-125 h-125 bg-emerald-200/40 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-112.5 h-112.5 bg-teal-200/40 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* ================= 1. HEADER SECTION ================= */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4 mt-5 lg:mt-0 ">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs backdrop-blur-md">
            <PhoneCall className="h-4 w-4 text-emerald-600 animate-pulse" />
            <span>Emergency Directory</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
            LGU Lupi Emergency & <br className="hidden sm:inline" />
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Help Desk Directory
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Quick access to official response teams, health officers, law
            enforcement, and municipal public service hotlines.
          </p>
        </div>

        {/* ================= 2. CONTROLS: SEARCH & CATEGORY FILTERS ================= */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Search Bar */}
          <div className="relative w-full max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by agency, department, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-slate-200 shadow-sm text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat.key
                    ? "bg-slate-950 text-white shadow-md shadow-slate-950/10"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ================= 3. HOTLINES GRID ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory + searchQuery}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredHotlines.map((hotline) => {
              const IconComponent = hotline.icon;
              return (
                <HotlineCard
                  variants={fadeInUp}
                  badge={hotline.badge}
                  name={hotline.name}
                  agency={hotline.agency}
                  desc={hotline.description}
                  number={hotline.number}
                  handleCopy={() => handleCopy(hotline.number)}
                  copiedNumber={copiedNumber}
                  altNumber={hotline.altNumber}
                  IconComponent={IconComponent}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredHotlines.length === 0 && (
          <div className="text-center py-12 space-y-3 bg-white rounded-3xl border border-slate-200">
            <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              No Hotlines Found
            </h3>
            <p className="text-slate-500 text-sm">
              Try clearing your search term or selecting a different category.
            </p>
          </div>
        )}

        {/* ================= 4. EMERGENCY BANNER ================= */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
              National Emergency
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              In need of nationwide emergency response?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              Dial <strong>911</strong> directly for nationwide emergency
              services, or <strong>117</strong> for PNP central dispatcher.
            </p>
          </div>

          <div className="flex items-center gap-3 z-10">
            <a
              href="tel:911"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Dial 911 Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
