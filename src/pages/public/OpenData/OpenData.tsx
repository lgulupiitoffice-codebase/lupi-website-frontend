import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Building2,
  Users,
  MapPin,
  Download,
  FileText,
  DollarSign,
  Zap,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Search,
  PieChart as PieIcon,
  BarChart3,
  Globe2,
  Filter,
  ArrowUpRight,
  Info,
  Phone,
  Mail,
  HelpCircle,
} from "lucide-react";

// Types
export interface DataCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
}

export interface InvestmentSector {
  sector: string;
  potential: string;
  growth: string;
  keyBarangays: string[];
  description: string;
  opportunities: string[];
}

export interface EconomicMetric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  subtext: string;
}

export default function InvestorOpenData() {
  const [activeTab, setActiveTab] = useState<"overview" | "datasets" | "sectors" | "incentives">("overview");
  const [selectedSector, setSelectedSector] = useState<string>("Agro-Industrial");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [downloadFormat, setDownloadFormat] = useState<string>("CSV");

  // Key Economic Indicators for Lupi, Camarines Sur
  const metrics: EconomicMetric[] = [
    {
      label: "Municipal Land Area",
      value: "199.12 sq km",
      change: "3.61% of CamSur",
      trend: "neutral",
      subtext: "Strategic agricultural & commercial land",
    },
    {
      label: "Total Population (2024)",
      value: "33,474",
      change: "+1.11% Growth",
      trend: "up",
      subtext: "22,500+ Active Working-Age Force",
    },
    {
      label: "Annual Regular Revenue",
      value: "₱188.6 Million",
      change: "+12.4% YoY",
      trend: "up",
      subtext: "2nd Municipal Income Class",
    },
    {
      label: "Registered Businesses",
      value: "840+",
      change: "+18.2% New MSMEs",
      trend: "up",
      subtext: "Agri-trading, retail & logistics",
    },
  ];

  // Open Datasets available for direct download
  const datasets = [
    {
      id: "DS-001",
      title: "Lupi Comprehensive Land Use Plan (CLUP) & Zoning Map",
      category: "Zoning & Geography",
      updated: "2026 Q1",
      size: "14.2 MB",
      format: ["PDF", "GEOJSON", "DWG"],
      downloads: 1240,
      description: "Official LGU spatial planning data, land classification (agricultural, industrial, residential, eco-tourism), and hazard overlay zones.",
    },
    {
      id: "DS-002",
      title: "Demographics & Labor Force Allocation by Barangay",
      category: "Demographics",
      updated: "2025 Q4",
      size: "2.8 MB",
      format: ["CSV", "XLSX", "JSON"],
      downloads: 890,
      description: "Age dependency distribution, skilled trade labor counts, literacy rates, and barangay-level household income brackets.",
    },
    {
      id: "DS-003",
      title: "Local Tax Structure, Schedule of Fees & Business Permits",
      category: "Fiscal & Business",
      updated: "2026 Q1",
      size: "1.5 MB",
      format: ["PDF", "CSV"],
      downloads: 1650,
      description: "Comprehensive Mayor's Permit processing fees, Real Property Tax (RPT) rates, local tax ordinance index, and fee exemptions.",
    },
    {
      id: "DS-004",
      title: "Road Network, Andaya Highway & SLEX Toll Road 5 Access Data",
      category: "Infrastructure",
      updated: "2026 Q2",
      size: "8.4 MB",
      format: ["PDF", "KMZ", "CSV"],
      downloads: 2100,
      description: "Logistics connectivity routes along Andaya Highway, PNR rail stations, and proposed SLEX TR5 interchange access points.",
    },
    {
      id: "DS-005",
      title: "Agricultural Yield & Livestock Output Volume Data",
      category: "Agriculture",
      updated: "2025 Q4",
      size: "3.1 MB",
      format: ["CSV", "XLSX"],
      downloads: 740,
      description: "Metric tonnage production statistics for coconut, rice, corn, abaca, poultry, and high-value fruit crops in Lupi.",
    },
    {
      id: "DS-006",
      title: "Power, Water Utility Infrastructure & Fiber Optic Reach",
      category: "Utilities",
      updated: "2026 Q1",
      size: "4.0 MB",
      format: ["PDF", "CSV"],
      downloads: 980,
      description: "CASURECO I electric grid coverage, municipal water district flow capacity, and telecom fiber backbone mapping.",
    },
  ];

  // Investment Sectors & Opportunities
  const investmentSectors: InvestmentSector[] = [
    {
      sector: "Agro-Industrial & Food Processing",
      potential: "High Priority",
      growth: "14.5% Annual Demand",
      keyBarangays: ["Poblacion", "Colacling", "Casay"],
      description: "Lupi’s rich agricultural land produces abundant coconut, rice, and livestock. Establish processing units for coconut oil, feeds, and cold storage facilities.",
      opportunities: [
        "Desiccated Coconut & Virgin Coconut Oil (VCO) Mills",
        "Cold Storage & Rice Milling Hubs",
        "Organic Fertilizer & Livestock Feed Processing",
        "Contract Farming for High-Value Vegetables",
      ],
    },
    {
      sector: "Logistics, Transport & Warehousing",
      potential: "Emerging Hotspot",
      growth: "22.0% Cargo Growth",
      keyBarangays: ["Andaya Highway Corridor", "San Jose"],
      description: "Situated along the main highway arterial (Andaya Highway / Maharlika linkage) with upcoming expressway connections, making Lupi a prime transshipment node.",
      opportunities: [
        "Highway Commercial & Freight Truck Rest Stops",
        "Regional Distribution Centers & Warehouses",
        "Heavy Equipment Rental & Repair Depots",
        "Express Line Inter-provincial Terminal Hubs",
      ],
    },
    {
      sector: "Commercial Retail & Financial Services",
      potential: "Moderate Growth",
      growth: "9.8% Consumer Spend",
      keyBarangays: ["Poblacion", "Tapi", "Bel-Cruz"],
      description: "Growing household income and active remittances increase demand for modern retail strips, banks, cooperatives, and pharmacy chains.",
      opportunities: [
        "Community Commercial Centers & Supermarkets",
        "Micro-finance & Banking Outlets / ATMs",
        "Hardware, Construction Supply & Auto Parts Stores",
        "Agri-Supply & Veterinary Product Outlets",
      ],
    },
    {
      sector: "Eco-Tourism & Agri-Tourism Parks",
      potential: "Strategic Advantage",
      growth: "11.2% Visitor Interest",
      keyBarangays: ["Bagsangan", "San Pedro", "Sooc"],
      description: "Leverage natural rivers, lush rolling hills, and rural landscapes for sustainable eco-resorts, farm-stay developments, and adventure parks.",
      opportunities: [
        "Agri-Tourism & Farm-to-Table Experience Resorts",
        "River Cruise & Nature Adventure Campgrounds",
        "Wellness & Cultural Heritage Retreat Centers",
      ],
    },
  ];

  // Filtered Datasets
  const filteredDatasets = datasets.filter((ds) => {
    const matchesSearch =
      ds.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ds.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ds.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <section className="relative w-full min-h-screen py-12 sm:py-20 bg-slate-50 text-slate-900 overflow-hidden">
      {/* Light Gradient Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-emerald-100/60 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-teal-100/50 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.25]"
        style={{
          backgroundImage: "radial-gradient(circle, #059669 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        
        {/* ================= HERO & TITLE SECTION ================= */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Globe2 className="w-4 h-4 text-emerald-600" />
            <span>Transparency & Economic Growth Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-serif leading-tight">
            Lupi Open Data <br className="hidden sm:inline" />
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Investor Gateway
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Access official municipal economic metrics, zoning plans, workforce demographics, and local tax incentives designed to help business leaders make confident investments in Lupi, Camarines Sur.
          </p>
        </div>

        {/* ================= TOP METRICS CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-200 hover:border-emerald-500/50 rounded-3xl p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                <span>{metric.label}</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <TrendingUp className="w-3 h-3" />
                  {metric.change}
                </span>
              </div>
              <div className="my-3">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {metric.value}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">{metric.subtext}</p>
            </motion.div>
          ))}
        </div>

        {/* ================= TAB NAVIGATION ================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {[
              { id: "overview", label: "Economic Overview", icon: BarChart3 },
              { id: "datasets", label: "Downloadable Datasets", icon: Download },
              { id: "sectors", label: "Priority Sectors", icon: Building2 },
              { id: "incentives", label: "Tax Incentives & Ordinance", icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Direct Contact Button */}
          <a
            href="#investor-helpdesk"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 px-4 py-2.5 rounded-2xl transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>LGU Investment Desk</span>
          </a>
        </div>

        {/* ================= TAB CONTENT 1: ECONOMIC OVERVIEW ================= */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Strategic Position & Connectivity */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Truck className="w-5 h-5 text-emerald-600" />
                      Strategic Highway & Rail Connectivity
                    </h3>
                    <p className="text-xs text-slate-500">
                      Primary entry point connecting Metro Manila to the Bicol Region
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                    Logistics Advantage
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      Andaya Highway Arterial
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Lupi serves as a core transit town along Andaya Highway, facilitating thousands of daily passenger and commercial freight trips.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <Zap className="w-4 h-4 text-emerald-600" />
                      SLEX Toll Road 5 & QuBEx
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Future expressway developments (SLEX TR5 & Quezon-Bicol Expressway) will cut freight transit time to Lucena & Manila down to 4 hours.
                    </p>
                  </div>
                </div>

                {/* Key Competitive Strengths */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Why Invest in Lupi, Camarines Sur?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Abundant & Low-Cost Agricultural Land Titles",
                      "Young, Highly Trainable English-Speaking Labor Force",
                      "Streamlined 1-Day Business Permit Processing",
                      "Tax Credit Incentives for Pioneer Agribusinesses",
                      "Stable CASURECO I Power Grid & Fiber Telecoms",
                      "Pro-Business LGU Governance & Peace Priority",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Business Support Card */}
              <div className="bg-linear-to-br from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif">Lupi Express Lane for Investors</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      The LGU Investment Promotion Board provides end-to-end concierge assistance—from land site inspection to zoning clearance and tax relief filings.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                    <div className="flex justify-between py-1 border-b border-white/10">
                      <span className="text-slate-400">Permit Approval</span>
                      <span className="font-bold text-emerald-300">Under 24 Hours</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/10">
                      <span className="text-slate-400">Local Tax Holiday</span>
                      <span className="font-bold text-emerald-300">Up to 3 Years</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">Site Matching</span>
                      <span className="font-bold text-emerald-300">Free LGU Concierge</span>
                    </div>
                  </div>
                </div>

                <a
                  href="#investor-helpdesk"
                  className="w-full py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs text-center transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Connect with Investment Officer</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </motion.div>
        )}

        {/* ================= TAB CONTENT 2: DOWNLOADABLE DATASETS ================= */}
        {activeTab === "datasets" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Search and Format Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search datasets (e.g., CLUP, Zoning, Tax rates)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 text-xs sm:text-sm rounded-2xl pl-10 pr-4 py-2.5 outline-none transition-all"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <span className="text-xs font-semibold text-slate-500">Default Download:</span>
                {["CSV", "PDF", "JSON"].map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setDownloadFormat(fmt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      downloadFormat === fmt
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Datasets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDatasets.map((ds) => (
                <div
                  key={ds.id}
                  className="bg-white border border-slate-200 hover:border-emerald-500/50 rounded-3xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold uppercase">
                        {ds.category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">{ds.id}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {ds.title}
                    </h4>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {ds.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span>Updated: {ds.updated}</span>
                      <span>Size: {ds.size}</span>
                      <span>{ds.downloads} Downloads</span>
                    </div>

                    <button
                      onClick={() => alert(`Downloading ${ds.title} in ${downloadFormat} format...`)}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Dataset ({downloadFormat})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ================= TAB CONTENT 3: PRIORITY INVESTMENT SECTORS ================= */}
        {activeTab === "sectors" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Sector Selector List */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block px-1">
                Select Economic Sector
              </span>
              {investmentSectors.map((sec) => {
                const isSelected = selectedSector === sec.sector;
                return (
                  <button
                    key={sec.sector}
                    onClick={() => setSelectedSector(sec.sector)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1 ${
                      isSelected
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/20"
                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{sec.sector}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                          isSelected ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {sec.potential}
                      </span>
                    </div>
                    <span className={`text-xs ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                      {sec.growth} Projected Expansion
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Sector Details Display */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              {(() => {
                const current = investmentSectors.find((s) => s.sector === selectedSector) || investmentSectors[0];
                return (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                          Sector Deep-Dive
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900 font-serif">{current.sector}</h3>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold shrink-0">
                        {current.growth}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {current.description}
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        Key Strategic Opportunities:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {current.opportunities.map((opp, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{opp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>Target Investment Locations:</span>
                      <div className="flex items-center gap-2">
                        {current.keyBarangays.map((bgy) => (
                          <span key={bgy} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold">
                            {bgy}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </motion.div>
        )}

        {/* ================= TAB CONTENT 4: TAX INCENTIVES ================= */}
        {activeTab === "incentives" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Local Investment Code Exemption</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Under the Lupi Investment Incentive Ordinance, eligible pioneer businesses in agriculture, manufacturing, and tourism enjoy significant tax discounts.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <strong>100% Business Tax Exemption</strong> for Year 1
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <strong>50% Real Property Tax (RPT) Discount</strong> for 3 years
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <strong>Waived Mayor's Permit Regulatory Fees</strong> for Year 1
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Ease of Doing Business Guarantee</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We strictly implement Republic Act 11032 (Ease of Doing Business Act) to eliminate red tape and fast-track private capital ventures in Lupi.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Single-window Boss (Business One-Stop Shop)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Digital submission & online fee payment options
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Dedicated Municipal Ombudsman for Investors
                </li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* ================= INVESTOR HELPDESK FOOTER CARD ================= */}
        <div
          id="investor-helpdesk"
          className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-10 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800"
        >
          <div className="space-y-3 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              Need Customized Data or Site Inspection?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">
              Speak with Lupi Investment Officer
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our LGU Investment Promotion Team is ready to assist you with tailored market analysis, land titling verification, and ordinance incentives guidance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="mailto:investments@lupi.gov.ph"
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Mail className="w-4 h-4" />
              <span>Email Investment Office</span>
            </a>
            <a
              href="tel:+63548810000"
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call Hotline</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}