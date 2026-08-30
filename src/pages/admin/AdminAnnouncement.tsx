import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  X,
  Upload,
  Pencil,
  Trash2,
  AlertCircle,
  Check,
} from "lucide-react";
import Badminton from "@/assets/events/badmintom.jpg";
import AnnouncementCard from "@/pages/public/Announcement/components/AnnouncementCard";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import { LuPlus } from "react-icons/lu";

// Announcement Data Structure Definition
export interface AnnouncementItem {
  id: number;
  tag: string;
  dateKey: string;
  dateDisplay: string;
  title: string;
  category: string;
  isPinned: boolean;
  image: string;
  time: string;
  location: string;
  desc: string;
  urgent: boolean;
  pinnedNote: string;
}

// Sample Initial Announcement Data
const initialAnnouncements: AnnouncementItem[] = [
  {
    id: 1,
    category: "Advisory",
    tag: "Urgent Advisory",
    title: "Schedule of Municipal Financial Assistance Distribution",
    dateKey: "2026-07-28",
    dateDisplay: "July 28, 2026",
    time: "8:00 AM - 4:00 PM",
    location: "Lupi Covered Court",
    desc: "All qualified beneficiaries are advised to report to the Lupi Covered Court starting at 8:00 AM. Please bring valid IDs and registration stubs.",
    urgent: true,
    isPinned: true,
    pinnedNote:
      "Bring 2 valid IDs and original registration stub. Distribution starts strictly at 8:00 AM.",
    image: Badminton,
  },
  {
    id: 2,
    tag: "Events",
    category: "Events",
    title: "𝟭𝘀𝘁 𝗠𝗔𝗬𝗢𝗥 𝗧𝗢𝗣𝗜 𝗕𝗔𝗗𝗠𝗜𝗡𝗧𝗢𝗡 𝗧𝗢𝗨𝗥𝗡𝗔𝗠𝗘𝗡𝗧",
    dateKey: "2026-09-17",
    dateDisplay: "September 17-18, 2026",
    time: "9:00 AM - 3:00 PM",
    location:
      "Multi-Purpose Covered Court, LGU Compound, Poblacion, Lupi, Camarines Sur",
    desc: `✅Free registration 
✅Team Tie (every team must consist 4 players) 
✅Double elimination
✅Slot draw before matches
👕𝗗𝗥𝗘𝗦𝗦 𝗖𝗢𝗗𝗘: Proper sports attire only
🏸𝙇𝙞𝙢𝙞𝙩𝙚𝙙 𝙨𝙡𝙤𝙩𝙨 𝙤𝙣𝙡𝙮— 𝙧𝙚𝙜𝙞𝙨𝙩𝙚𝙧 𝙚𝙖𝙧𝙡𝙮!`,
    urgent: false,
    isPinned: true,
    pinnedNote: `🏸 𝙊𝙉𝙇𝙔 20 𝙎𝙇𝙊𝙏𝙎 𝘼𝙑𝘼𝙄𝙇𝘼𝘽𝙇𝙀: 10 Slots reserved for participating schools, 10 Slots open for other eligible players/teams`,
    image: Badminton,
  },
  {
    id: 3,
    tag: "Development",
    category: "Development",
    title: "Public Hearing for New Infrastructure & Road Projects",
    dateKey: "2026-08-10",
    dateDisplay: "August 10, 2026",
    time: "1:30 PM - 5:00 PM",
    location: "Municipal Session Hall",
    desc: "Join us at the Session Hall as we present the upcoming farm-to-market road developments and municipal infrastructure projects.",
    urgent: false,
    isPinned: false,
    pinnedNote:
      "Open to all residents, business owners, and local transport operators.",
    image: Badminton,
  },
];

const CATEGORIES = [
  "All",
  "Events",
  "Advisory",
  "Services",
  "Development",
  "General",
];

export default function AdminAnnouncement() {
  const [items, setItems] = useState<AnnouncementItem[]>(initialAnnouncements);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal State Controls
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null);

  // Lightbox Poster State
  const [selectedPoster, setSelectedPoster] = useState<{
    title: string;
    image: string;
  } | null>(null);

  // Form State for Add / Edit Actions
  const [formData, setFormData] = useState<Partial<AnnouncementItem>>({
    title: "",
    category: "Events",
    tag: "Events",
    dateKey: "",
    dateDisplay: "",
    time: "",
    location: "",
    desc: "",
    pinnedNote: "",
    urgent: false,
    isPinned: false,
    image: Badminton,
  });

  const animate = useInOutAnimation();

  // Handle Form Inputs
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Image Upload Handling with Base64 Preview
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Format YYYY-MM-DD to standard human-readable display string
  const formatDisplayDate = (rawDate: string) => {
    if (!rawDate) return "";
    const dateObj = new Date(rawDate);
    if (isNaN(dateObj.getTime())) return rawDate;
    return dateObj.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Open Creation Modal
  const handleOpenAddModal = () => {
    setFormData({
      title: "",
      category: "Events",
      tag: "Events",
      dateKey: new Date().toISOString().split("T")[0],
      dateDisplay: "",
      time: "8:00 AM - 5:00 PM",
      location: "",
      desc: "",
      pinnedNote: "",
      urgent: false,
      isPinned: false,
      image: Badminton,
    });
    setIsAddModalOpen(true);
  };

  // Open Edit Modal with Pre-populated Data
  const handleOpenEditModal = (item: AnnouncementItem) => {
    setEditingItem(item);
    setFormData({ ...item });
  };

  // Save New Announcement
  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newItem: AnnouncementItem = {
      id: Date.now(),
      title: formData.title || "Untitled Announcement",
      category: formData.category || "General",
      tag: formData.tag || formData.category || "General",
      dateKey: formData.dateKey || new Date().toISOString().split("T")[0],
      dateDisplay:
        formData.dateDisplay || formatDisplayDate(formData.dateKey || ""),
      time: formData.time || "N/A",
      location: formData.location || "Lupi Municipality",
      desc: formData.desc || "",
      pinnedNote: formData.pinnedNote || "",
      urgent: !!formData.urgent,
      isPinned: !!formData.isPinned,
      image: formData.image || Badminton,
    };

    setItems((prev) => [newItem, ...prev]);
    setIsAddModalOpen(false);
  };

  // Save Edited Announcement
  const handleUpdateSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const updatedItem: AnnouncementItem = {
      ...editingItem,
      title: formData.title || editingItem.title,
      category: formData.category || editingItem.category,
      tag: formData.tag || formData.category || editingItem.tag,
      dateKey: formData.dateKey || editingItem.dateKey,
      dateDisplay:
        formData.dateDisplay || formatDisplayDate(formData.dateKey || ""),
      time: formData.time || editingItem.time,
      location: formData.location || editingItem.location,
      desc: formData.desc || editingItem.desc,
      pinnedNote: formData.pinnedNote || "",
      urgent: !!formData.urgent,
      isPinned: !!formData.isPinned,
      image: formData.image || editingItem.image,
    };

    setItems((prev) =>
      prev.map((item) => (item.id === editingItem.id ? updatedItem : item)),
    );
    setEditingItem(null);
  };

  // Delete Announcement
  const handleDeleteItem = (id: number) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setEditingItem(null);
    }
  };

  // Filter Logic
  const filteredAnnouncements = items.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <section
      id="all-announcements"
      className="relative flex min-h-screen w-full flex-col bg-slate-50 text-slate-800 overflow-hidden pt-12 pb-20 items-center justify-center"
    >
      {/* Background Decorative Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M19 19V11h2v8h8v2h-8v8h-2v-8h-8v-2h8z' fill='%200edb91' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        animate={{ scale: [1, 1.15, 1], x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Layout Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <motion.div
            variants={itemVariants}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-800 shadow-xs backdrop-blur-sm"
          >
            <Megaphone className="h-4 w-4 text-emerald-600 animate-bounce" />
            <span>Administrative Control Center</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900"
          >
            Announcement{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-teal-500 bg-clip-text text-transparent">
              Management
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600"
          >
            Publish, edit, and organize municipal updates, public health
            advisories, and community events for LGU Lupi.
          </motion.p>
        </motion.div>

        {/* Search, Filter, & Add Control Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-8 flex flex-col gap-5 rounded-2xl border border-slate-200/90 bg-white/90 p-4 sm:p-6 shadow-sm backdrop-blur-md"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search announcements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 shadow-xs outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
              <span className="text-xs sm:text-sm font-medium text-slate-500 whitespace-nowrap">
                Showing{" "}
                <span className="font-bold text-slate-900">
                  {filteredAnnouncements.length}
                </span>{" "}
                {filteredAnnouncements.length === 1 ? "result" : "results"}
              </span>

              <button
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-emerald-600/20 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <LuPlus className="w-4 h-4 stroke-3" />
                <span>New Announcement</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-slate-100 pt-4 scrollbar-none">
            <Filter className="h-4 w-4 text-slate-400 shrink-0 mr-1" />
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200/60"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Announcement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenEditModal(item)}
              className="cursor-pointer group relative transform transition-transform duration-200 hover:-translate-y-1"
            >
              <AnnouncementCard
                variants={animate.itemVariants}
                setSelectedDate={() => handleOpenEditModal(item)}
                image={item.image}
                title={item.title}
                urgent={item.urgent}
                tag={item.tag}
                isPinned={item.isPinned}
                dateDisplay={item.dateDisplay || item.dateKey}
                desc={item.desc}
                pinnedNote={item.pinnedNote}
              />
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg pointer-events-none z-20">
                <Pencil className="w-3 h-3" /> Edit
              </div>
            </div>
          ))}
        </div>

        {filteredAnnouncements.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border border-slate-200/80 shadow-xs my-8">
            <AlertCircle className="w-12 h-12 text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              No Announcements Found
            </h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm">
              Try adjusting your search criteria or create a new announcement.
            </p>
          </div>
        )}

        {/* Pagination */}
        {filteredAnnouncements.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ amount: 0.15 }}
            transition={{ delay: 0.1 }}
            className="mt-12 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:bg-emerald-50 hover:text-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="px-4 text-xs font-semibold text-slate-600">
              Page {currentPage} of 1
            </span>

            <button
              type="button"
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={true}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:bg-emerald-50 hover:text-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>

      {/* ================= MODAL: NEW ANNOUNCEMENT ================= */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl border border-slate-100 overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 bg-linear-to-r from-emerald-800 to-teal-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-white/10 text-white">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">New Announcement</h3>
                    <p className="text-xs text-emerald-200">
                      Publish updates to the official public portal
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleCreateSubmit}
                className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Announcement Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    placeholder="e.g. Municipal Financial Assistance Distribution"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-white"
                    >
                      {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Badge / Tag Label
                    </label>
                    <input
                      type="text"
                      name="tag"
                      placeholder="e.g. Urgent Advisory, Events"
                      value={formData.tag}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      name="dateKey"
                      value={formData.dateKey}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Custom Date Label (Optional)
                    </label>
                    <input
                      type="text"
                      name="dateDisplay"
                      placeholder="e.g. September 17-18, 2026"
                      value={formData.dateDisplay}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Time Schedule
                    </label>
                    <input
                      type="text"
                      name="time"
                      placeholder="e.g. 8:00 AM - 4:00 PM"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Location / Venue
                    </label>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. Lupi Covered Court"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Announcement Banner Image
                  </label>
                  <div className="flex items-center gap-4">
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                      />
                    )}
                    <label className="flex-1 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:border-emerald-500 rounded-xl p-3 cursor-pointer transition-colors bg-slate-50 hover:bg-emerald-50/50">
                      <Upload className="w-4 h-4 text-slate-500" />
                      <span className="text-xs font-semibold text-slate-600">
                        Upload Image File
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Description *
                  </label>
                  <textarea
                    name="desc"
                    rows={4}
                    required
                    placeholder="Enter full details, program guidelines, contact info..."
                    value={formData.desc}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 resize-y"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Pinned Note (Optional Highlights)
                  </label>
                  <textarea
                    name="pinnedNote"
                    rows={2}
                    placeholder="e.g. Bring 2 valid IDs and original registration stub."
                    value={formData.pinnedNote}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="urgent"
                      checked={!!formData.urgent}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-rose-600">
                      Mark as Urgent
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="isPinned"
                      checked={!!formData.isPinned}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-amber-600">
                      Pin to Top
                    </span>
                  </label>
                </div>

                {/* Submit Actions */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-md shadow-emerald-600/20 cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Publish Announcement
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MODAL: EDIT ANNOUNCEMENT DETAILS ================= */}
      <AnimatePresence>
        {editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditingItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl border border-slate-100 overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Pencil className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold tracking-tight">
                    Edit Announcement #{editingItem.id}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(editingItem.id)}
                    className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/20 transition-colors flex items-center gap-1 text-xs font-bold"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Delete</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Edit Form */}
              <form
                onSubmit={handleUpdateSubmit}
                className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Announcement Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-white"
                    >
                      {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Badge Tag
                    </label>
                    <input
                      type="text"
                      name="tag"
                      value={formData.tag}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      name="dateKey"
                      value={formData.dateKey}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Custom Date Display
                    </label>
                    <input
                      type="text"
                      name="dateDisplay"
                      value={formData.dateDisplay}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Time Schedule
                    </label>
                    <input
                      type="text"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Location / Venue
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Banner Image
                  </label>
                  <div className="flex items-center gap-4">
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                      />
                    )}
                    <label className="flex-1 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:border-emerald-500 rounded-xl p-3 cursor-pointer transition-colors bg-slate-50">
                      <Upload className="w-4 h-4 text-slate-500" />
                      <span className="text-xs font-semibold text-slate-600">
                        Replace Banner Image
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Description
                  </label>
                  <textarea
                    name="desc"
                    rows={4}
                    required
                    value={formData.desc}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Pinned Note
                  </label>
                  <textarea
                    name="pinnedNote"
                    rows={2}
                    value={formData.pinnedNote}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="urgent"
                      checked={!!formData.urgent}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-rose-600">
                      Mark as Urgent
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="isPinned"
                      checked={!!formData.isPinned}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-amber-600">
                      Pin to Top
                    </span>
                  </label>
                </div>

                {/* Footer Controls */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-md shadow-emerald-600/20 cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= LIGHTBOX POSTER IMAGE MODAL ================= */}
      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPoster(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-slate-900/80 p-2 text-slate-300 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative max-h-[80vh] w-full bg-black flex items-center justify-center">
                <img
                  src={selectedPoster.image}
                  alt={selectedPoster.title}
                  className="max-h-[80vh] w-full object-contain"
                />
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-800">
                <h4 className="text-sm sm:text-base font-semibold text-white">
                  {selectedPoster.title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
