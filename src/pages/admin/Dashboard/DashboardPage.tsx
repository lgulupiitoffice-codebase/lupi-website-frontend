import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoNotificationsSharp,
  IoCallOutline,
  IoCopyOutline,
  IoCheckmarkOutline,
} from "react-icons/io5";
import {
  LuPlus,
  LuTrendingUp,
  LuUsers,
  LuCalendar,
  LuEye,
} from "react-icons/lu";
import Pattern from "@/assets/pattern/intersecting-waves-split-white.svg";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import {
  fetchFreshVisitor,
  getCachedVisitor,
  isVisitorCacheStale,
  type IVisitor,
  type IVisitorAnalyticsResponse,
} from "@/axios/visitor/visitor-api";
import toast from "react-hot-toast";

interface Hotline {
  name: string;
  number: string;
  department: string;
}

// Updated Monthly Data with Full Month Names for Clearer Labeling
const MONTHLY_DATA = [
  { label: "January", count: 2400 },
  { label: "February", count: 3200 },
  { label: "March", count: 2800 },
  { label: "April", count: 4500 },
  { label: "May", count: 5200 },
  { label: "June", count: 4800 },
  { label: "July", count: 6100 },
  { label: "August", count: 5900 },
  { label: "September", count: 7200 },
  { label: "October", count: 8100 },
  { label: "November", count: 7600 },
  { label: "December", count: 9400 },
];

const YEARLY_DATA = [
  { label: "2021", count: 28000 },
  { label: "2022", count: 42000 },
  { label: "2023", count: 58000 },
  { label: "2024", count: 74000 },
  { label: "2025", count: 89000 },
  { label: "2026", count: 105000 },
];

export default function DashboardPage() {
  const animate = useInOutAnimation();
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<"monthly" | "yearly">("monthly");
  const [hoveredDataIndex, setHoveredDataIndex] = useState<number | null>(null);
  const [analytics, setAnalytics] = useState<IVisitorAnalyticsResponse>();
  const [loading, setLoading] = useState(true);

  // Fetch Visitor Analytics
  useEffect(() => {
    let isMounted = true;

    const loadVisitor = async () => {
      try {
        /*
         * 1. READ CACHE FIRST
         */
        const cachedVisitor = getCachedVisitor();

        if (cachedVisitor && isMounted) {
          setAnalytics(cachedVisitor);
          setLoading(false);
        } else if (isMounted) {
          setLoading(true);
        }

        /*
         * 2. CHECK IF REVALIDATION IS NEEDED
         */
        const shouldRevalidate = !cachedVisitor || isVisitorCacheStale();

        if (!shouldRevalidate) {
          return;
        }

        /*
         * 3. FETCH FRESH DATA FROM BACKEND
         */
        const response = await fetchFreshVisitor();

        if (!isMounted) return;

        /*
         * 4. UPDATE ONLY IF DATA CHANGED
         */
        setAnalytics((currentAnalytics) => {
          const currentData = JSON.stringify(currentAnalytics);
          const freshData = JSON.stringify(response);

          if (currentData === freshData) {
            return currentAnalytics;
          }

          return response;
        });
      } catch (error) {
        console.error("Failed to load visitor analytics:", error);

        /*
         * 5. SHOW ERROR ONLY IF NO CACHE EXISTS
         */
        if (!getCachedVisitor() && isMounted) {
          toast.error("Failed to load visitor analytics.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadVisitor();

    return () => {
      isMounted = false;
    };
  }, []);

  const hotlines: Hotline[] = [
    {
      name: "MDRRMO Lupi",
      number: "0909-821-4054",
      department: "Disaster Response",
    },
    {
      name: "Lupi PNP Station",
      number: "0998-598-5973",
      department: "Police Emergency",
    },
    {
      name: "Lupi Bureau of Fire Protection",
      number: "0906-706-6481",
      department: "Fire Response",
    },
  ];

  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  if (!analytics?.monthlyData) return;
  // Dynamic calculations for chart
  const activeDataset =
    timeframe === "monthly" ? analytics?.monthlyData : analytics?.yearlyData;
  const maxCount = Math.max(...activeDataset.map((d) => d.count));
  const totalVisitors = activeDataset.reduce(
    (sum, item) => sum + item.count,
    0,
  );
  const avgVisitors = Math.round(totalVisitors / activeDataset.length);

  // SVG Chart path generation (wider width for full month labels)
  const chartHeight = 185;
  const chartWidth = 850;
  const points = activeDataset.map((d, idx) => {
    const x = (idx / (activeDataset.length - 1)) * (chartWidth - 80) + 40;
    const y = chartHeight - (d.count / maxCount) * (chartHeight - 40) - 20;
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const prev = points[i - 1];
    const cx = (prev.x + point.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${point.y}, ${point.x} ${point.y}`;
  }, "");

  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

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
      </motion.div>

      {/* Hero Banner with Emergency Hotlines */}
      <motion.div
        variants={animate.itemVariants}
        className="w-full relative rounded-3xl overflow-hidden bg-linear-to-r from-emerald-900 via-teal-800 to-slate-900 shadow-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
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
        <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-40 mix-blend-overlay">
          <img
            src={Pattern}
            className="w-full object-cover -scale-y-100 h-32"
            alt="background overlay"
          />
        </div>
      </motion.div>

      {/* VISITOR ANALYTICS SECTION WITH MONTHLY & YEARLY LABELS */}
      <motion.div
        variants={animate.itemVariants}
        className="w-full rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col gap-6"
      >
        {/* Analytics Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <LuTrendingUp className="text-emerald-600 w-5 h-5" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Portal Visitor Analytics (
                {timeframe === "monthly"
                  ? "Monthly Breakdown"
                  : "Yearly Trends"}
                )
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time public portal traffic & engagement statistics
            </p>
          </div>

          {/* Timeframe Filter Switch Button */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200/80 self-start sm:self-auto">
            <button
              onClick={() => setTimeframe("monthly")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                timeframe === "monthly"
                  ? "bg-white text-emerald-800 shadow-sm border border-slate-200/60"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LuCalendar className="w-3.5 h-3.5" />
              <span>Monthly</span>
            </button>
            <button
              onClick={() => setTimeframe("yearly")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                timeframe === "yearly"
                  ? "bg-white text-emerald-800 shadow-sm border border-slate-200/60"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LuUsers className="w-3.5 h-3.5" />
              <span>Yearly</span>
            </button>
          </div>
        </div>

        {/* Analytics Stats Overview Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-center gap-3">
            <div className="p-3 bg-emerald-500/10 text-emerald-700 rounded-xl">
              <LuEye className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">
                Total Visitors ({timeframe})
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900">
                {totalVisitors.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100 flex items-center gap-3">
            <div className="p-3 bg-teal-500/10 text-teal-700 rounded-xl">
              <LuTrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">
                Average Traffic
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900">
                {avgVisitors.toLocaleString()} /{" "}
                {timeframe === "monthly" ? "mo" : "yr"}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100 flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 text-cyan-700 rounded-xl">
              <LuUsers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">
                Peak Traffic
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900">
                {maxCount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* SVG Animated Line Chart with Month Labels */}
        <div className="relative w-full overflow-x-auto pt-4 pb-4">
          <div className="min-w-187.5 relative">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight + 25}`}
              className="w-full h-auto overflow-visible"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="50%" stopColor="#0d9488" />
                  <stop offset="100%" stopColor="#0891b2" />
                </linearGradient>
              </defs>

              {/* Horizontal Background Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                const y = chartHeight * ratio;
                return (
                  <line
                    key={i}
                    x1="20"
                    y1={y}
                    x2={chartWidth - 20}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                );
              })}

              <AnimatePresence mode="wait">
                {/* Area Gradient Fill */}
                <motion.path
                  key={`area-${timeframe}`}
                  d={areaD}
                  fill="url(#chartGradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />

                {/* Main Line */}
                <motion.path
                  key={`line-${timeframe}`}
                  d={pathD}
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </AnimatePresence>

              {/* Interactive Data Points and Month Labels */}
              {points.map((p, idx) => (
                <g key={idx} className="cursor-pointer">
                  {/* Invisible hover area */}
                  <rect
                    x={p.x - 30}
                    y={0}
                    width={60}
                    height={chartHeight + 25}
                    fill="transparent"
                    onMouseEnter={() => setHoveredDataIndex(idx)}
                    onMouseLeave={() => setHoveredDataIndex(null)}
                  />

                  {/* Pulsing Outer Ring on Hover */}
                  {hoveredDataIndex === idx && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={10}
                      className="fill-emerald-400/30 stroke-emerald-500 animate-ping"
                    />
                  )}

                  {/* Circle Marker */}
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r={hoveredDataIndex === idx ? 6 : 4.5}
                    className={`${
                      hoveredDataIndex === idx
                        ? "fill-emerald-600 stroke-white stroke-2"
                        : "fill-white stroke-emerald-600 stroke-2"
                    } transition-all duration-200`}
                  />

                  {/* X-Axis Month / Year Labels */}
                  <text
                    x={p.x}
                    y={chartHeight + 22}
                    textAnchor="middle"
                    className={`text-[11px] font-bold ${
                      hoveredDataIndex === idx
                        ? "fill-emerald-700 font-extrabold"
                        : "fill-slate-500"
                    } transition-colors`}
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Hover Tooltip Overlay */}
            {hoveredDataIndex !== null && (
              <div
                className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-full bg-slate-900 text-white text-xs py-1.5 px-3 rounded-xl shadow-lg border border-slate-700 flex flex-col items-center gap-0.5 z-20"
                style={{
                  left: `${(points[hoveredDataIndex].x / chartWidth) * 100}%`,
                  top: `${points[hoveredDataIndex].y + 5}px`,
                }}
              >
                <span className="text-[10px] text-emerald-400 font-semibold uppercase">
                  {points[hoveredDataIndex].label}
                </span>
                <span className="font-extrabold text-sm">
                  {points[hoveredDataIndex].count.toLocaleString()} visitors
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
