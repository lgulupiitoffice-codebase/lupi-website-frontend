import { useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Filter,
  Users,
  Award,
  Building2,
  X,
  ShieldCheck,
  RotateCcw,
  UserCheck,
  Info,
} from "lucide-react";
import StatisticCard from "./components/StatisticsCard";
import BarangayCard from "./components/BarangayCard";
import BarangayModal from "./components/BarangayModal";
import useInOutAnimation from "@/hooks/useInOutAnimation";

import {
  fetchFreshBarangay,
  getCachedBarangay,
  isBarangayCacheStale,
  type Barangay,
} from "@/axios/barangay/barangay-api";
import toast from "react-hot-toast";

// ==========================================
// 1. DATA MODEL & CMS TYPES (Section 13)
// ==========================================

export interface BarangayOfficial {
  id: string;
  name: string;
  position:
    | "Barangay Captain"
    | "Kagawad"
    | "SK Chairperson"
    | "Barangay Secretary"
    | "Barangay Treasurer";
  photoUrl?: string;
  status: "Active" | "Inactive";
}

export interface BarangayService {
  id: string;
  title: string;
  description: string;
  requirements?: string[];
  processingTime?: string;
}

export interface BarangayProject {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  status: "Ongoing" | "Completed" | "Planned";
  date: string;
}

// ==========================================
// 2. MOCK DATA (PLACEHOLDERS FOR LGU LUPI)
// ==========================================

// ==========================================
// 3. MAIN COMPONENT: BARANGAY DIRECTORY
// ==========================================

export default function BarangayDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPopulationRange, setSelectedPopulationRange] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedBarangayModal, setSelectedBarangayModal] =
    useState<Barangay>();
  const [isLoading] = useState(false);

  // State of data
  const [barangay, setBarangay] = useState<Barangay[]>([]);
  const [loading, setLoading] = useState(true);
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Fetch of Barangay Data with Cache
  useEffect(() => {
    let isMounted = true;

    const loadBarangay = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedBarangay = getCachedBarangay();

        if (cachedBarangay && isMounted) {
          // Show cached events immediately
          setBarangay(cachedBarangay);

          // No loading spinner when cache exists
          setLoading(false);
        } else if (isMounted) {
          // No cache → show initial loading state
          setLoading(true);
        }

        /*
         * =====================================================
         * 2. DETERMINE IF REVALIDATION IS NEEDED
         * =====================================================
         */

        const shouldRevalidate = !cachedBarangay || isBarangayCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshBarangay();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setBarangay((currentBarangay) => {
          const currentData = JSON.stringify(currentBarangay);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentBarangay;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load barangay data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedBarangay && isMounted) {
          toast.error("Failed to load barangay");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadBarangay();

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter Logic
  const filteredBarangays = useMemo(() => {
    return barangay.filter((b) => {
      // Search
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        b.barangayName.toLowerCase().includes(query) ||
        b.captain.toLowerCase().includes(query) ||
        b.address.toLowerCase().includes(query);

      // Population Range Filter
      let matchesPopulation = true;
      if (selectedPopulationRange === "<2000")
        matchesPopulation = b.population < 2000;
      if (selectedPopulationRange === "2000-3000")
        matchesPopulation = b.population >= 2000 && b.population <= 3000;
      if (selectedPopulationRange === ">3000")
        matchesPopulation = b.population > 3000;

      return matchesSearch && matchesPopulation;
    });
  }, [searchQuery, selectedPopulationRange, selectedStatus, barangay]);

  // Statistics Aggregations
  const totalBarangaysCount = barangay.length;
  const totalResidentsCount = useMemo(
    () => barangay.reduce((acc, curr) => acc + curr.population, 0),
    [barangay],
  );
  const activeCaptainsCount = useMemo(
    () => barangay.filter((b) => b.captain?.trim()).length,
    [barangay],
  );
  const totalOfficialsCount = useMemo(
    () =>
      barangay.reduce(
        (acc, curr) => acc + curr.officials.length + (curr.captain ? 1 : 0),
        0,
      ),
    [barangay],
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedPopulationRange("All");
    setSelectedStatus("All");
  };

  const animate = useInOutAnimation();
  if (!loading) {
    console.log("Successfully fetched");
  }

  return (
    <section className="w-full bg-slate-50 text-slate-900 font-sans min-h-screen pb-24">
      {/* ==========================================
          1. HERO / HEADER SECTION
      ========================================== */}
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        className="relative bg-linear-to-b from-slate-900 via-slate-900 to-emerald-950 text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Subtle Map / Geographic Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-6 text-center">
          {/* Breadcrumb Navigation */}
          <motion.nav
            variants={animate.itemVariants}
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 backdrop-blur-md"
          >
            <a href="/" className="hover:text-emerald-400 transition-colors">
              Home
            </a>
            <span>/</span>
            <span className="text-slate-400">Government</span>
            <span>/</span>
            <span className="text-emerald-400">Barangay Directory</span>
          </motion.nav>

          {/* Title & Tagline */}
          <div className="space-y-3 max-w-3xl mx-auto">
            <motion.h1
              variants={animate.itemVariants}
              className="text-3xl sm:text-5xl font-black tracking-tight leading-tight"
            >
              Barangay{" "}
              <span className="text-emerald-400 underline decoration-amber-400 decoration-4 underline-offset-8">
                Directory
              </span>
            </motion.h1>
            <motion.p
              variants={animate.itemVariants}
              className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed"
            >
              “Know Your Barangay. Connect With Your Community.” Explore the
              barangays of Lupi and discover important information about our
              communities, local officials, population, and public services.
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-12">
        {/* ==========================================
            2. DIRECTORY STATISTICS CARDS
        ========================================== */}
        <motion.div
          variants={animate.containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <StatisticCard
            variants={animate.itemVariants}
            title="Total Barangays"
            Icon={Building2}
            value={totalBarangaysCount}
            design={"bg-emerald-50 text-emerald-700"}
          />
          <StatisticCard
            variants={animate.itemVariants}
            title="Total Residents"
            Icon={Users}
            value={totalResidentsCount}
            design={"bg-teal-50 text-teal-700"}
          />
          <StatisticCard
            variants={animate.itemVariants}
            title="Active Captains"
            Icon={Award}
            value={activeCaptainsCount}
            design={"bg-amber-50 text-amber-700"}
          />
          <StatisticCard
            variants={animate.itemVariants}
            title="Barangay Officials"
            Icon={UserCheck}
            value={totalOfficialsCount}
            design={"bg-cyan-50 text-cyan-700"}
          />
        </motion.div>

        {/* ==========================================
            3. SEARCH AND FILTER SYSTEM
        ========================================== */}
        <motion.div
          variants={animate.containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4"
        >
          <motion.div
            variants={animate.itemVariants}
            className="flex flex-col lg:flex-row items-center gap-4"
          >
            {/* Search Input */}
            <div className="relative w-full lg:flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search barangay by name, captain, or landmark..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium transition-all text-slate-800 placeholder:text-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-emerald-600 shrink-0" />
                <select
                  value={selectedPopulationRange}
                  onChange={(e) => setSelectedPopulationRange(e.target.value)}
                  className="w-full sm:w-auto px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:border-emerald-500 outline-none cursor-pointer"
                >
                  <option value="All">All Populations</option>
                  <option value="<2000">Under 2,000 residents</option>
                  <option value="2000-3000">2,000 - 3,000 residents</option>
                  <option value=">3000">Above 3,000 residents</option>
                </select>
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full sm:w-auto px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:border-emerald-500 outline-none cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              {(searchQuery ||
                selectedPopulationRange !== "All" ||
                selectedStatus !== "All") && (
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer w-full sm:w-auto shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* ==========================================
            4. BARANGAY GRID & CARDS
        ========================================== */}
        <div>
          {isLoading ? (
            // Skeleton Loading State (Section 16)
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4 animate-pulse"
                >
                  <div className="h-44 bg-slate-200 rounded-2xl w-full" />
                  <div className="h-6 bg-slate-200 rounded w-1/2" />
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-10 bg-slate-200 rounded-xl w-full" />
                </div>
              ))}
            </div>
          ) : filteredBarangays.length > 0 ? (
            <motion.div
              variants={animate.containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredBarangays.map((barangay) => (
                <>
                  <BarangayCard
                    image={() => setLightboxImage(barangay.imageUrl)}
                    variants={animate.itemVariants}
                    key={barangay._id}
                    cover={barangay.imageUrl}
                    name={barangay.barangayName}
                    address={barangay.address}
                    population={barangay.population}
                    officials={barangay.officials.length + 1}
                    captain={barangay.captain}
                    setSelectedBarangay={() =>
                      setSelectedBarangayModal(barangay)
                    }
                  />
                </>
              ))}
            </motion.div>
          ) : (
            // No Results State (Section 16)
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                <Info className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Barangay Not Found
              </h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Try searching using a different barangay name or clearing active
                filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition-all cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Administrative Data Verification Note (Section 14) */}
        <motion.div
          variants={animate.itemVariants}
          className="p-4 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-start gap-3 text-xs text-slate-600"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p>
            <strong>Official Administrative Note:</strong> Information published
            in this directory is verified and maintained by the authorized LGU
            Lupi Administrator. Population figures are based on verified
            municipal census data.
          </p>
        </motion.div>
      </div>

      {/* ==========================================
          5. DETAILED BARANGAY PROFILE MODAL
      ========================================== */}
      <AnimatePresence>
        {selectedBarangayModal && (
          <>
            <BarangayModal
              setSelectedBarangayModal={() =>
                setSelectedBarangayModal(undefined)
              }
              cover={selectedBarangayModal.imageUrl}
              name={selectedBarangayModal.barangayName}
              address={selectedBarangayModal.address}
              description={selectedBarangayModal.desc}
              history={selectedBarangayModal.history}
              captainName={selectedBarangayModal.captain}
              officials={selectedBarangayModal.officials}
              population={selectedBarangayModal.population}
              households={selectedBarangayModal.household}
              area={selectedBarangayModal.areaKm2}
              contact={selectedBarangayModal.phone ?? ""}
              email={selectedBarangayModal.email ?? ""}
              officeHours={selectedBarangayModal.officeHours ?? ""}
              dataLastUpdated={selectedBarangayModal.dataLastUpdated}
              services={selectedBarangayModal.services}
            />
          </>
        )}
      </AnimatePresence>
      {/* ================= 4. LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW ================= */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-60 bg-slate-100/20 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-slate-950 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightboxImage}
              alt="Full View"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
