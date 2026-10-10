import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TreePlanting from "@/assets/news/mayor-2.jpg";
import SB from "@/assets/news/image_lupi30.jpg";
import Multipurpose from "@/assets/news/image_lupi6.jpg";
import Municipal from "@/assets/logos-webp/LGU-NEW.webp";
import {
  Search,
  Calendar,
  Clock,
  Pin,
  AlertTriangle,
  FileText,
  ChevronRight,
  Newspaper,
  X,
  User,
  Building2,
} from "lucide-react";
import {
  fetchFreshNews,
  getCachedNews,
  isNewsCacheStale,
  type News,
} from "@/axios/news/news-api";
import toast from "react-hot-toast";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string[]; // Expanded rich content array for detailed modal view
  category: "Government" | "Advisory" | "Community" | "Infrastructure";
  date: string;
  readTime: string;
  image: string;
  author?: string;
  department?: string;
  isPinned?: boolean;
  isAlert?: boolean;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: "1",
    title: "DPWH & LGU Road Maintenance Update along Andaya Highway",
    excerpt:
      "Engineers are regulating traffic along the main thoroughfare to complete ongoing road stabilization and box culvert repairs safely.",
    content: [
      "The Department of Public Works and Highways (DPWH), in coordination with the Local Government Unit (LGU) of Lupi, Camarines Sur, announces ongoing road maintenance and structural reinforcement operations along critical sections of the Maharlika / Andaya Highway.",
      "Heavy machinery and engineering teams are actively rehabilitating box culverts and reinforcing slopes prone to erosion during heavy rainfall. To maintain public safety, continuous single-lane traffic schemes are being implemented in affected barangays.",
      "Motorists and commercial transport operators are advised to expect minor travel delays during peak hours (6:00 AM – 9:00 AM and 4:00 PM – 7:00 PM). LGU traffic enforcers and PNP officers are deployed 24/7 on-site to direct vehicle flow.",
      "For urgent road emergencies or roadside assistance, please contact the Lupi Disaster Risk Reduction and Management Office (MDRRMO) hotline.",
    ],
    category: "Advisory",
    date: "Sep 05, 2026",
    readTime: "2 min read",
    author: "Engr. R. Santos",
    department: "Municipal Engineering & MDRRMO",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800",
    isPinned: true,
    isAlert: true,
  },
  {
    id: "2",
    title: "Tree Planting Initiative at Bicol Natural Park (Brgy. Sooc)",
    excerpt:
      "Over 8,000 volunteers and LGU officials join hands to plant native trees in an effort to rehabilitate open forest lands.",
    content: [
      "In observance of National Environmental Month, over 8,000 community volunteers, youth organizations, and LGU officials gathered at Barangay Sooc to participate in the 2026 Tree Planting Initiative across the Bicol Natural Park reserve.",
      "The activity targeted degraded forest boundaries, planting thousands of native hardwood seedlings including Narra, Molave, and White Lauan. The initiative aims to enhance local biodiversity and mitigate soil erosion across watersheds.",
      "Mayor and local council members expressed gratitude to the DENR and local barangay councils for providing logistical support and ensuring post-planting monitoring programs.",
    ],
    category: "Community",
    date: "Aug 28, 2026",
    readTime: "4 min read",
    author: "Environment Office",
    department: "MENRO Lupi",
    image: TreePlanting,
  },
  {
    id: "3",
    title: "Lupi Municipal Council Passes New Farmers Support Resolution",
    excerpt:
      "The Sangguniang Bayan approves financial assistance packages and seed allocation programs for local agricultural cooperatives.",
    content: [
      "The Sangguniang Bayan of Lupi has officially passed Resolution No. 42-2026, granting comprehensive financial subsidies, organic fertilizer grants, and high-yield seed allocations to recognized local farming cooperatives.",
      "This ordinance is structured to cushion local agricultural workers against fluctuating market prices and climate uncertainties while promoting sustainable farming techniques.",
      "Registration for beneficiary validation is currently ongoing across all barangay halls through the Municipal Agriculture Office (MAO).",
    ],
    category: "Government",
    date: "Aug 20, 2026",
    readTime: "3 min read",
    author: "Office of the Secretary",
    department: "Sangguniang Bayan",
    image: SB,
  },
  {
    id: "4",
    title: "Multi-Purpose Gymnasium Construction Reaches Phase 2",
    excerpt:
      "Progress continues on schedule for the new town center facility designed to house local sports leagues and emergency shelter operations.",
    content: [
      "Construction for the Lupi Civic & Sports Multi-Purpose Gymnasium has officially entered Phase 2, focusing on the installation of structural steel roofing trusses and interior concrete stands.",
      "Once completed, the state-of-the-art complex will serve dual roles: hosting municipal sporting events and serving as a disaster-resilient evacuation facility capable of housing up to 1,200 individuals.",
      "Completion for Phase 2 is targeted for late Q4 2026.",
    ],
    category: "Infrastructure",
    date: "Aug 12, 2026",
    readTime: "5 min read",
    author: "Project Management Team",
    department: "Lupi Infrastructure Office",
    image: Multipurpose,
  },
];

const CATEGORIES = [
  "All",
  "Government",
  "Advisory",
  "Community",
  "Infrastructure",
];

export default function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<News | null>(null);
  // State of data
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Fetch of Reel Data with Cache
  useEffect(() => {
    let isMounted = true;

    const loadNews = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedNews = getCachedNews();

        if (cachedNews && isMounted) {
          // Show cached events immediately
          setNews(cachedNews);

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

        const shouldRevalidate = !cachedNews || isNewsCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshNews();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setNews((currentNews) => {
          const currentData = JSON.stringify(currentNews);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentNews;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load reels data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedNews && isMounted) {
          toast.error("Failed to load news.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadNews();

    return () => {
      isMounted = false;
    };
  }, []);

  // Lock body scroll when modal opens
  useEffect(() => {
    if (selectedArticle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedArticle]);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredNews = news.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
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
    <section className="py-25 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen font-sans relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Official Bulletins</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              News & Announcements
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Stay up-to-date with the latest public notices, LGU programs,
              travel advisories, and community highlights in Lupi, Camarines
              Sur.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search news & updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs sm:text-sm text-slate-800 outline-none transition-all shadow-2xs"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl background-emerald text-white overflow-hidden shadow-xl border border-slate-800"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 z-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" /> Important Advisory
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                    <Pin className="w-3.5 h-3.5 text-emerald-400" /> Pinned
                    Notice
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold leading-tight hover:text-emerald-400 transition-colors cursor-pointer">
                  Stories That Keep Our Community Connected
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                  Stay informed with the latest news, updates, and stories from
                  the Municipality of Lupi. Discover the latest developments,
                  programs, and initiatives that keep our community connected
                  and moving forward.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400"></div>
            </div>

            <div className="lg:col-span-5 relative min-h-60 lg:min-h-full cursor-pointer group overflow-hidden">
              <img
                src={Municipal}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-emerald-950 via-emerald-900/40 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <AnimatePresence mode="wait">
          {filteredNews.length > 0 ? (
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredNews.map((item) => (
                <article
                  key={item._id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Article Thumbnail */}
                  <div
                    onClick={() => setLightboxImage(item.imageUrl)}
                    className="relative h-48 w-full overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={item.imageUrl || undefined}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold border border-white/50 shadow-2xs">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />{" "}
                          {formatDate(item.date)}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {item.readingTime}
                        </span>
                      </div>

                      <h3
                        onClick={() => setSelectedArticle(item)}
                        className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-emerald-600 transition-colors line-clamp-2 cursor-pointer"
                      >
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3"></p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedArticle(item)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <span>Read Story</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            /* Empty State */
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">
                No announcements found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try adjusting your search query or selecting a different
                category filter.
              </p>
            </div>
          )}
        </AnimatePresence>

        {/* MODAL POPUP FOR NEWS DETAILS */}
        <AnimatePresence>
          {selectedArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedArticle(null)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col border border-slate-100"
              >
                {/* Modal Header Image */}
                <div className="relative h-56 sm:h-72 w-full shrink-0 bg-slate-900">
                  <img
                    src={selectedArticle.imageUrl || undefined}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Close Floating Button */}
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all cursor-pointer border border-white/20 shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Badge & Metadata Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                    <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-xs">
                      {selectedArticle.category}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-slate-200">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />{" "}
                        {formatDate(selectedArticle.date)}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-400" />{" "}
                        {selectedArticle.readingTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Modal Content Body */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  {/* Title */}
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {selectedArticle.title}
                  </h2>

                  {/* Author / Department Meta */}
                  {(selectedArticle.author || selectedArticle.department) && (
                    <div className="flex items-center gap-4 py-3 px-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600">
                      {selectedArticle.author && (
                        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                          <User className="w-4 h-4 text-emerald-600" />
                          <span>{selectedArticle.author}</span>
                        </div>
                      )}
                      {selectedArticle.department && (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Building2 className="w-4 h-4 text-slate-400" />
                          <span>{selectedArticle.department}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Article Content Paragraphs */}
                  <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                    <p>{selectedArticle.content}</p>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4 shrink-0">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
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
