import  { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Pin,
  X,
  FileText,
  Sparkles,
  UploadCloud,
  Globe,
  Info,
  Plus,
  Trash2,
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
  // Safe array normalization logic for dates
  const initialDates = event?.date
    ? Array.isArray(event.date)
      ? event.date.map((d) =>
          typeof d === "string" ? d.split("T")[0] : new Date(d).toISOString().split("T")[0]
        )
      : [typeof event.date === "string" ? event.date : new Date(event.date).toISOString().split("T")[0]]
    : [""];

  // Safe array normalization logic for links
  const initialLinks: EventLink[] = event?.links
    ? Array.isArray(event.links)
      ? event.links
      : [event.links]
    : [{ title: "", link: "" }];

  // Local State Management for Dynamic Lists
  const [datesList, setDatesList] = useState<string[]>(initialDates);
  const [dynamicLinks, setDynamicLinks] = useState<EventLink[]>(initialLinks);

  // Keyboard shortcut for quick closing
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

  // Handlers for Date Fields
  const handleAddDate = () => setDatesList([...datesList, ""]);
  const handleRemoveDate = (index: number) =>
    setDatesList(datesList.filter((_, i) => i !== index));
  const handleDateChange = (index: number, val: string) => {
    const updated = [...datesList];
    updated[index] = val;
    setDatesList(updated);
  };

  // Handlers for Link Fields
  const handleAddLink = () =>
    setDynamicLinks([...dynamicLinks, { title: "", link: "" }]);
  const handleRemoveLink = (index: number) =>
    setDynamicLinks(dynamicLinks.filter((_, i) => i !== index));
  const handleLinkChange = (
    index: number,
    field: "title" | "link",
    val: string
  ) => {
    const updated = [...dynamicLinks];
    updated[index][field] = val;
    setDynamicLinks(updated);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop overlay with modern subtle blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeEventModal}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        />

        {/* Main Modal Shell (Light Background Theme) */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Control Bar */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={closeEventModal}
              className="p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-600 shadow-sm border border-slate-200 backdrop-blur-md transition-all cursor-pointer"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Hero Header Banner - Light Pastel Soft Theme */}
          <div className="relative w-full h-32 sm:h-40 bg-linear-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-slate-100 p-6 sm:p-8 flex items-end justify-between overflow-hidden">
            {coverImage && (
              <img
                src={coverImage}
                alt="Event cover"
                className="absolute inset-0 w-full h-full object-cover opacity-15 blur-xs"
              />
            )}

            <div className="relative z-10 space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Event Configuration</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
                Update Event Details
              </h1>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="overflow-y-auto custom-scrollbar flex-1 p-6 sm:p-8 space-y-6 bg-white">
            {/* Core Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Title
                </label>
                <input
                  type="text"
                  defaultValue={event.title}
                  placeholder="Enter event title"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Time Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Time
                </label>
                <input
                  type="text"
                  defaultValue={event.time}
                  placeholder="e.g. 09:00 AM - 05:00 PM"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Dynamic Dates Section */}
              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    Event Dates
                  </label>
                  <button
                    type="button"
                    onClick={handleAddDate}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Date</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {datesList.map((d, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="date"
                        value={d}
                        onChange={(e) => handleDateChange(index, e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                      />
                      {datesList.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDate(index)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer shrink-0"
                          title="Remove Date"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Location Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Location
                </label>
                <input
                  type="text"
                  defaultValue={event.location}
                  placeholder="Event venue or online link"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Description Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Description
                </label>
                <textarea
                  rows={3}
                  defaultValue={event.desc}
                  placeholder="Describe your event..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              {/* Pinned Note Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Pin className="w-4 h-4 text-amber-600" />
                  Pinned Note
                </label>
                <input
                  type="text"
                  defaultValue={event.pinnedNote}
                  placeholder="Important note highlighted at the top"
                  className="w-full px-4 py-3 rounded-xl bg-amber-50/60 border border-amber-200 text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Content Info Section */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                Additional Content Info
              </label>
              <textarea
                rows={2}
                defaultValue={event.content?.info}
                placeholder="Additional extended context..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
              />
            </div>

            {/* Dynamic Section: Contacts & Dynamic Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Contacts Display */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Contact Details
                </label>
                <div className="space-y-2">
                  {contactsList.length > 0 ? (
                    contactsList.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3"
                      >
                        <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-800 truncate">
                            {c.person || "Contact Person"}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {c.number || "No number provided"}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-400 text-center">
                      No contacts listed
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Link & Title Fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-600" />
                    Related Links
                  </label>
                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Link</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {dynamicLinks.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            handleLinkChange(idx, "title", e.target.value)
                          }
                          placeholder="Link Title (e.g. Documentation)"
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {dynamicLinks.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveLink(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="url"
                        value={item.link}
                        onChange={(e) =>
                          handleLinkChange(idx, "link", e.target.value)
                        }
                        placeholder="https://example.com"
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Media Upload Area */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-emerald-600" />
                Cover Image
              </label>
              <div className="relative border-2 border-dashed border-slate-200 hover:border-emerald-400 rounded-2xl p-6 text-center transition-all cursor-pointer bg-slate-50/50 hover:bg-emerald-50/30">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-emerald-700">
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

          {/* Sticky Action Footer */}
          <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={closeEventModal}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
            >
              Close Details
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}