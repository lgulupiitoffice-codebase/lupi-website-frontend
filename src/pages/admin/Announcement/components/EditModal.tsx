import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Pin,
  ExternalLink,
  X,
  FileText,
  Sparkles,
  UploadCloud,
  Globe,
  Info,
} from "lucide-react";
import type { Event } from "@/axios/events/event-api";

export interface EventLink {
  title: string;
  link: string;
}

export interface EventContact {
  person: string;
  number: string;
}

interface AnnouncementModalProps {
  closeEventModal: () => void;
  event?: Event;
}

export default function EditModal({
  event,
  closeEventModal,
}: AnnouncementModalProps) {
  const [copied, setCopied] = React.useState(false);

  // Keyboard shortcut for quick closing (Accessibility)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEventModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeEventModal]);

  if (!event) return null;

  // Resolve Image URL safely
  const coverImage = Array.isArray(event.optimizedImageUrl)
    ? event.optimizedImageUrl[0]
    : event.optimizedImageUrl || event.imageUrl;

  // Resolve Contacts list safely
  const contactsList: EventContact[] = Array.isArray(event.contact)
    ? event.contact
    : event.contact
      ? [event.contact]
      : [];

  // Resolve External Links safely
  const linksList: EventLink[] = Array.isArray(event.links)
    ? event.links
    : event.links
      ? [event.links]
      : [];

  // Date Formatting helper
  const formatDateRange = (dates: (Date | string)[]) => {
    if (!dates || dates.length === 0) return "Date TBD";
    return dates
      .map((d) =>
        new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      )
      .join(" - ");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop overlay with modern blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeEventModal}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
        />

        {/* Main Modal Shell */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Control Bar */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={closeEventModal}
              className="p-2.5 rounded-full bg-slate-900/40 hover:bg-slate-900/70 text-white backdrop-blur-md transition-all cursor-pointer border border-white/20 shadow-sm"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Hero Header Banner */}
          <div className="relative w-full h-36 sm:h-44 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 p-6 sm:p-8 flex items-end justify-between overflow-hidden">
            {coverImage && (
              <img
                src={coverImage}
                alt="Event cover"
                className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xs"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

            <div className="relative z-10 space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium backdrop-blur-md mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Event Details</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Update Event Configuration
              </h1>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="overflow-y-auto custom-scrollbar flex-1 p-6 sm:p-8 space-y-6">
            {/* Core Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  Title
                </label>
                <input
                  type="text"
                  defaultValue={event.title}
                  placeholder="Enter event title"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Date Input/Display */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                  Date
                </label>
                <input
                  type="text"
                  defaultValue={
                    Array.isArray(event.date)
                      ? formatDateRange(event.date)
                      : event.date || ""
                  }
                  placeholder="Select or enter dates"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Description Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-500" />
                  Description
                </label>
                <textarea
                  rows={3}
                  defaultValue={event.desc}
                  placeholder="Describe your event..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              {/* Time Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-500" />
                  Time
                </label>
                <input
                  type="text"
                  defaultValue={event.time}
                  placeholder="e.g. 09:00 AM - 05:00 PM"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Location Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  Location
                </label>
                <input
                  type="text"
                  defaultValue={event.location}
                  placeholder="Event venue or online link"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Pinned Note */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Pin className="w-4 h-4 text-amber-500" />
                  Pinned Note
                </label>
                <input
                  type="text"
                  defaultValue={event.pinnedNote}
                  placeholder="Important note pinned to the top of details"
                  className="w-full px-4 py-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Content Info (Nested object) */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-500" />
                Additional Content Info
              </label>
              <textarea
                rows={2}
                defaultValue={event.content?.info}
                placeholder="Additional extended context..."
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
              />
            </div>

            {/* Dynamic Lists Section (Contacts & Links) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Contacts */}
              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-500" />
                  Contact Details
                </label>
                <div className="space-y-2">
                  {contactsList.length > 0 ? (
                    contactsList.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center gap-3"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {c.person || "Contact Person"}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {c.number || "No number provided"}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400 text-center">
                      No contacts listed
                    </div>
                  )}
                </div>
              </div>

              {/* External Links */}
              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-500" />
                  Related Links
                </label>
                <div className="space-y-2">
                  {linksList.length > 0 ? (
                    linksList.map((l, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <ExternalLink className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                            {l.title || l.link}
                          </span>
                        </div>
                        <a
                          href={l.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-emerald-600 hover:text-emerald-500 font-semibold flex-shrink-0"
                        >
                          Visit
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400 text-center">
                      No external links provided
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Media Upload Area */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-emerald-500" />
                Cover Image
              </label>
              <div className="relative group border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 rounded-2xl p-6 text-center transition-all cursor-pointer bg-slate-50/50 dark:bg-slate-800/30">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Click to upload
                    </span>{" "}
                    or drag and drop
                  </div>
                  <p className="text-[10px] text-slate-400">
                    SVG, PNG, JPG or GIF (max. 800x400px)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Modal Action Footer */}
          <div className="px-6 sm:px-8 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-end gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={closeEventModal}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer"
            >
              Close Details
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
