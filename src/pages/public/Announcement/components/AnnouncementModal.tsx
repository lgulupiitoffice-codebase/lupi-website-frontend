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
  Share2,
  Check,
  FileText,
  Sparkles,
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

export default function AnnouncementModal({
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

  const handleShare = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay with blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeEventModal}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
        />

        {/* Main Modal Shell */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 16 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Control Bar */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="p-2.5 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-lg backdrop-blur-md transition-all cursor-pointer border border-white/40"
              title="Share Event"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={closeEventModal}
              className="p-2.5 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-lg backdrop-blur-md transition-all cursor-pointer border border-white/40"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Scrollable Content Container */}
          <div className="overflow-y-auto custom-scrollbar flex-1">
            {/* Hero Cover Header */}
            <div className="relative w-full h-56 sm:h-72 bg-slate-900 overflow-hidden">
              {coverImage ? (
                <img
                  src={coverImage}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-linear-to-br from-emerald-600 via-teal-700 to-slate-900 flex items-center justify-center">
                  <Sparkles className="w-16 h-16 text-emerald-300/30" />
                </div>
              )}
              {/* Gradient Scrim for Contrast */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Title Header Badge & Text Overlay */}
              <div className="absolute bottom-5 left-6 right-6 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" /> Official Event
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight drop-shadow-sm">
                  {event.title}
                </h1>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Pinned Note Highlight */}
              {event.pinnedNote && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 text-amber-900 flex items-start gap-3 shadow-xs"
                >
                  <Pin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 fill-amber-600" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700">
                      Important Notice
                    </p>
                    <p className="text-sm font-medium leading-relaxed">
                      {event.pinnedNote}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Key Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Date */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="p-2.5 rounded-xl bg-emerald-100/80 text-emerald-700 shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800">
                      {formatDateRange(event.date)}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="p-2.5 rounded-xl bg-teal-100/80 text-teal-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Time
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800">
                      {event.time || "Schedule Unspecified"}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 sm:col-span-2">
                  <div className="p-2.5 rounded-xl bg-cyan-100/80 text-cyan-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Location
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                      {event.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Event Summary / Description */}
              {event.desc && (
                <div className="space-y-2 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    About This Event
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                    {event.desc}
                  </p>
                </div>
              )}

              {/* Detailed Content / Agenda */}
              {event.content?.info && (
                <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase tracking-wider">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>Additional Information</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {event.content.info}
                  </p>
                </div>
              )}

              {/* Contact Info Section */}
              {contactsList.length > 0 && (
                <div className="space-y-3 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Contact Persons
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {contactsList.map((c, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60 border border-emerald-100/80 text-xs"
                      >
                        <div className="flex items-center gap-2 text-slate-700 font-semibold truncate">
                          <User className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="truncate">{c.person}</span>
                        </div>
                        <a
                          href={`tel:${c.number}`}
                          className="flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-200/60 transition-colors shrink-0"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{c.number}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Resources / Links */}
              {linksList.length > 0 && (
                <div className="space-y-3 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Relevant Links & Documents
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {linksList.map((l, idx) => (
                      <a
                        key={idx}
                        href={l.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors group"
                      >
                        <span>{l.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Modal Action Footer */}
          <div className="p-4 sm:px-8 border-t border-slate-100 bg-white/90 backdrop-blur-md flex justify-end">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={closeEventModal}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-lg shadow-slate-900/10 transition-all cursor-pointer text-center"
            >
              Close Details
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
