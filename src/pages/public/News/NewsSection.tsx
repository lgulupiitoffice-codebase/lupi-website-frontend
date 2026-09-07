import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Pin,
  AlertTriangle,
  FileText,
  ChevronRight,
  Newspaper,
  Share2,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: "Government" | "Advisory" | "Community" | "Infrastructure";
  date: string;
  readTime: string;
  image: string;
  isPinned?: boolean;
  isAlert?: boolean;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: "1",
    title: "DPWH & LGU Road Maintenance Update along Andaya Highway",
    excerpt:
      "Engineers are regulating traffic along the main thoroughfare to complete ongoing road stabilization and box culvert repairs safely.",
    category: "Advisory",
    date: "Sep 05, 2026",
    readTime: "2 min read",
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
    category: "Community",
    date: "Aug 28, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    isPinned: true,
    isAlert: true,
  },
  {
    id: "3",
    title: "Lupi Municipal Council Passes New Farmers Support Resolution",
    excerpt:
      "The Sangguniang Bayan approves financial assistance packages and seed allocation programs for local agricultural cooperatives.",
    category: "Government",
    date: "Aug 20, 2026",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    title: "Multi-Purpose Gymnasium Construction Reaches Phase 2",
    excerpt:
      "Progress continues on schedule for the new town center facility designed to house local sports leagues and emergency shelter operations.",
    category: "Infrastructure",
    date: "Aug 12, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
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

  const filteredNews = NEWS_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const pinnedNews = NEWS_DATA.find((item) => item.isPinned);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen font-sans">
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
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs sm:text-sm text-slate-800 outline-none transition-all"
            />
          </div>
        </div>

        {/* Pinned Important Advisory Banner */}
        {pinnedNews && !searchQuery && selectedCategory === "All" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl bg-slate-900 text-white overflow-hidden shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 z-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" /> Important
                      Advisory
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                      <Pin className="w-3.5 h-3.5 text-emerald-400" /> Pinned
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold leading-tight hover:text-emerald-400 transition-colors cursor-pointer">
                    {pinnedNews.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {pinnedNews.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-400" />{" "}
                      {pinnedNews.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-400" />{" "}
                      {pinnedNews.readTime}
                    </span>
                  </div>

                  <button className="inline-flex items-center gap-1.5 font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer group">
                    <span>Read Full Notice</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-60 lg:min-h-full">
                <img
                  src={pinnedNews.image}
                  alt={pinnedNews.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-slate-900 via-slate-900/40 to-transparent" />
              </div>
            </div>
          </motion.div>
        )}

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
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Article Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold border border-white/50 shadow-xs">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {item.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {item.readTime}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer">
                        <span>Read Story</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        title="Share story"
                        className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" />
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
      </div>
    </section>
  );
}
