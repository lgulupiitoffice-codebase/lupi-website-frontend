import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Share2,
  X,
  Sparkles,
  Calendar,
  Search,
  MapPin,
  Bookmark,
  Eye,
  Video,
  Flame,
  TrendingUp,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import SampleReel from "@/assets/LGU-Video.mp4";
import Cover from "@/assets/logo-video.mp4";
import { fetchFreshReel, getCachedReel, isReelCacheStale, type Reel } from "@/axios/reel/reel-api";
import toast from "react-hot-toast";

export interface ReelItem {
  id: number;
  title: string;
  category: "Events" | "Projects" | "Updates" | "Culture" | "Announcements";
  videoUrl: string;
  duration: string;
  date: string;
  location: string;
  description: string;
  views: number;
}

export default function Media() {
  const animate = useInOutAnimation();

  // Active Category Filter
  const [activeTab, setActiveTab] = useState<
    "All" | "Events" | "Projects" | "Updates" | "Culture"
  >("All");

  // Active Selected Reel for Full-Screen Reels View
  const [selectedReel, setSelectedReel] = useState<Reel | null>(null);

  // Mute / Unmute State
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Card Hover Play Trackers
  const [playingCardId, setPlayingCardId] = useState<number | null>(null);

  // Bookmark States
  const [bookmarkedItems, setBookmarkedItems] = useState<
    Record<number, boolean>
  >({});

  // State of data
  const [reels, setReel] = useState<Reel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Search Filter
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch of Reel Data with Cache
  useEffect(() => {
    let isMounted = true;

    const loadReelData = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedReel = getCachedReel();

        if (cachedReel && isMounted) {
          // Show cached events immediately
          setReel(cachedReel);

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

        const shouldRevalidate =
          !cachedReel || isReelCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshReel();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setReel((currentReel) => {
          const currentData = JSON.stringify(currentReel);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentReel;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load reels data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedReel && isMounted) {
          toast.error("Failed to load reels.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadReelData();

    return () => {
      isMounted = false;
    };
  }, []);
 
  

  // Toggle Bookmark
  const toggleBookmark = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter Logic
  const filteredReels = reels.filter((reel) => {
    const matchesTab = activeTab === "All" ? true : reel.category === activeTab;
    const matchesSearch =
      reel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Format Date
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section
      id="media-gallery"
      className="relative w-full min-h-screen py-24  bg-slate-50 text-slate-900 overflow-hidden flex flex-col items-center"
    >
      {/* Light Background Decor */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-emerald-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-[5%] w-96 h-96 bg-teal-200/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Light Grid Pattern Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(16,185,129,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 flex flex-col gap-8 sm:gap-12"
      >
        {/* ================= HERO COVER BANNER (VIDEO BACKGROUND) ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="relative w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden border border-slate-200 bg-black shadow-xl shadow-slate-200/50"
        >
          {/* Cover Direct Video element */}
          <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
            <video
              src={Cover}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              className="w-full h-full object-cover object-center filter brightness-90"
            />

            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />

            {/* Top Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 z-20">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md text-emerald-300 text-xs font-semibold tracking-wide">
                <Flame className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                <span>Municipal Short Reels</span>
              </span>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-full bg-slate-900/60 border border-white/20 hover:bg-slate-900 text-white backdrop-blur-md transition-all shadow-md"
              title={isMuted ? "Unmute sound" : "Mute sound"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              )}
            </button>

            {/* Cover Banner Text Content */}
            <div className="absolute bottom-6 left-4 sm:bottom-8 sm:left-8 right-4 sm:right-8 flex flex-col md:flex-row md:items-end justify-between gap-4 z-20">
              <div className="max-w-2xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                  <TrendingUp className="w-4 h-4" />
                  <span>Official Activity Shorts Hub</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                  Municipal Stories &{" "}
                  <span className="bg-linear-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                    Highlights in Reels
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 sm:line-clamp-none max-w-xl">
                  Catch up with bite-sized short video updates on town projects,
                  community cultural events, and municipal announcements.
                </p>
              </div>

              {/* Action Stats Pill */}
              <div className="flex items-center gap-3 shrink-0 bg-slate-900/80 border border-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl text-white">
                <div className="text-center px-2">
                  <span className="block text-base font-extrabold text-white">
                    24+
                  </span>
                  <span className="text-[10px] text-slate-300 uppercase tracking-wider">
                    Weekly Reels
                  </span>
                </div>
                <div className="h-6 w-px bg-slate-700" />
                <div className="text-center px-2">
                  <span className="block text-base font-extrabold text-emerald-400">
                    85K+
                  </span>
                  <span className="text-[10px] text-slate-300 uppercase tracking-wider">
                    Views
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= CONTROLS: CATEGORIES & SEARCH BAR ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-3 sm:p-4 rounded-3xl shadow-xs"
        >
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {(["All", "Events", "Projects", "Updates", "Culture"] as const).map(
              (tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeReelTabLight"
                        className="absolute inset-0 bg-emerald-600 rounded-2xl shadow-md shadow-emerald-600/20"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5" />
                      {tab}
                    </span>
                  </button>
                );
              },
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search reels or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 text-xs sm:text-sm rounded-2xl pl-10 pr-8 py-2.5 outline-none transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* ================= REELS GRID (PURE VIDEO DRIVEN) ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${searchQuery}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
          >
            {filteredReels.map((reel) => {
              const isBookmarked = bookmarkedItems[Number(reel._id)];
              const isCardPlaying = playingCardId === Number(reel._id);

              return (
                <motion.div
                  key={reel._id}
                  layout
                  whileHover={{ y: -6 }}
                  onMouseEnter={() => setPlayingCardId( Number(reel._id))}
                  onMouseLeave={() => setPlayingCardId(null)}
                  onClick={() => setSelectedReel(reel)}
                  className="group relative flex flex-col justify-between bg-black border border-slate-200 hover:border-emerald-500/50 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer aspect-9/16"
                >
                  {/* DIRECT VIDEO ELEMENT (NO IMAGE THUMBNAIL) */}
                  <video
                    src={reel.videoUrl}
                    preload="metadata"
                    autoPlay={isCardPlaying}
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Dark Overlay Gradient for video text legibility */}
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/20 to-slate-950/30 z-10 pointer-events-none" />

                  {/* TOP OVERLAY INFO */}
                  <div className="relative z-20 p-3 sm:p-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900/70 text-emerald-300 border border-white/10 backdrop-blur-md">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      {reel.category}
                    </span>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-md">
                      {reel.duration}
                    </span>
                  </div>

                  {/* PLAY / PAUSE BUTTON ICON OVERLAY */}
                  <div className="relative z-20 self-center my-auto opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg backdrop-blur-xs">
                      {isCardPlaying ? (
                        <Pause className="w-6 h-6 fill-white" />
                      ) : (
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      )}
                    </div>
                  </div>

                  {/* BOTTOM CARD CONTENT */}
                  <div className="relative z-20 p-3 sm:p-4 space-y-2.5 text-white">
                    <h3 className="text-xs sm:text-sm font-extrabold group-hover:text-emerald-300 transition-colors line-clamp-2 leading-snug drop-shadow-xs">
                      {reel.title}
                    </h3>

                    {/* Date and Location */}
                    <div className="flex items-center justify-between text-[10px] sm:text-xs text-slate-200 font-medium">
                      <span className="flex items-center gap-1 truncate max-w-[55%]">
                        <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{reel.location}</span>
                      </span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Calendar className="w-3 h-3 text-emerald-400 shrink-0" />
                        {formatDate(reel.date)}
                      </span>
                    </div>

                    {/* Footer Info: Views & Bookmark Only */}
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-slate-200">
                      <span className="flex items-center gap-1.5 text-[11px] text-slate-300 font-medium">
                        <Eye className="w-3.5 h-3.5 text-emerald-400" />
                        {reel.views >= 1000
                          ? `${(reel.views / 1000).toFixed(1)}k`
                          : reel.views}{" "}
                        views
                      </span>

                      <button
                        onClick={(e) => toggleBookmark(Number(reel._id), e)}
                        className="p-1 rounded-md hover:text-emerald-300 text-slate-300 transition-colors"
                        title="Bookmark Reel"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            isBookmarked
                              ? "fill-emerald-400 text-emerald-400"
                              : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filteredReels.length === 0 && (
          <div className="text-center py-16 px-4 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <Video className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-800">
              No short video reels found
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search filter or switching to another category.
            </p>
          </div>
        )}
      </motion.div>

      {/* ================= FULL SCREEN REELS MODAL PLAYER ================= */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[90vh] max-h-200 rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedReel(null)}
                className="absolute top-4 right-4 z-40 p-2.5 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200 shadow-md backdrop-blur-md transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* REEL VIDEO PLAYER COLUMN */}
              <div className="relative flex-1 bg-slate-950 flex items-center justify-center overflow-hidden min-h-[50vh] md:min-h-full">
                <video
                  src={selectedReel.videoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                />

                {/* Sound Toggle inside Reel Player Overlay */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-4 left-4 z-30 p-2.5 rounded-full bg-slate-900/80 text-white border border-white/10 backdrop-blur-md"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                  )}
                </button>
              </div>

              {/* REEL SIDEBAR CONTENT */}
              <div className="w-full md:w-80 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200 bg-white">
                <div className="space-y-4">
                  {/* Category Badge & Date */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      {selectedReel.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatDate(selectedReel.date)}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {selectedReel.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {selectedReel.description}
                    </p>
                  </div>

                  {/* Location & Views */}
                  <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
                    <div className="flex items-center gap-2 text-emerald-700 font-medium">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{selectedReel.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Eye className="w-4 h-4 text-slate-400" />
                      <span>
                        {selectedReel.views.toLocaleString()} Total Views
                      </span>
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS (BOOKMARK & SHARE ONLY) */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => toggleBookmark(Number(selectedReel._id))}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                      bookmarkedItems[Number(selectedReel._id)]
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        bookmarkedItems[Number(selectedReel._id)]
                          ? "fill-emerald-600 text-emerald-600"
                          : ""
                      }`}
                    />
                    <span>
                      {bookmarkedItems[Number(selectedReel._id)] ? "Saved" : "Save Reel"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: selectedReel.title,
                          text: selectedReel.description,
                          url: window.location.href,
                        });
                      }
                    }}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                    title="Share Reel"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
