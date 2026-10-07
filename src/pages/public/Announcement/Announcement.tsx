import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Calendar as CalendarIcon,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  X,
  Pin,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import AnnouncementCard from "./components/AnnouncementCard";
import {
  fetchFreshEvents,
  getCachedEvents,
  isEventsCacheStale,
  getEventById,
  type Event,
} from "@/axios/events/event-api";
import AnnouncementModal from "./components/AnnouncementModal";
import toast from "react-hot-toast";
import CoverImage from "@/assets/tourist-spot/lourdes.png";

export interface AnnouncementItem {
  id: number;
  tag: string;
  title: string;
  dateKey: string;
  contactPerson: string;
  contactNumber: string;
  dateDisplay: string;
  time: string;
  location: string;
  desc: string;
  urgent: boolean;
  isPinned: boolean;
  pinnedNote: string;
  // Updated to support multiple images
  images?: string[];
  // Retained for backward compatibility
  image?: string;
}

export default function Announcement() {
  const animate = useInOutAnimation();
  const [selectedEvents, setSelectedEvents] = useState<Event[]>([]);
  const [openEventListModal, setOpenEventListModal] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [openEventModal, setOpenEventModal] = useState(false);
  const [selectedEventID, setSelectedEventID] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<Event>();

  // Selected date for event modal popup
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Calendar State (Defaults automatically to the current active month and year)
  const [currentDate, setCurrentDate] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );

  // Events Dataset

  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedEvents = getCachedEvents();

        if (cachedEvents && isMounted) {
          // Show cached events immediately
          setEvents(cachedEvents);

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

        const shouldRevalidate = !cachedEvents || isEventsCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshEvents();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setEvents((currentEvents) => {
          const currentData = JSON.stringify(currentEvents);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentEvents;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load events:", error);
        toast.error("Failed to load events:");

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedEvents && isMounted) {
          toast.error("Failed to load events.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetched selected event
  useEffect(() => {
    if (!selectedEventID) return;

    const fetchSelectedEvent = async () => {
      try {
        const response = await getEventById(selectedEventID);

        setSelectedEvent(response.data);
        setOpenEventModal(true);
      } catch (error) {
        console.error("Failed to fetch selected event:", error);
        toast.error("Failed to load event details.");
      }
    };

    fetchSelectedEvent();
  }, [selectedEventID]);

  // Calendar Helper Logic
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  ).getDay();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };

  const getFormattedDateKey = (dayNumber: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(dayNumber).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const isCurrentMonthShown =
    today.getFullYear() === currentDate.getFullYear() &&
    today.getMonth() === currentDate.getMonth();
  const monthKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;

  // Close Modal
  const handleCloseEventModal = () => {
    setOpenEventModal(false);
    setSelectedEvent(undefined);
    setSelectedEventID("");
    setSelectedDate(null);
  };
  const handleCloseEventListModal = () => {
    setOpenEventListModal(false);
    setSelectedEvents([]);
    setSelectedDate(null);
  };

  // Format Date
  const formatEventDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const normalizeDate = (date: string) => {
    return date.split("T")[0];
  };

  const openModalForDate = (date: string) => {
    const matchedEvents = events.filter((event) =>
      event.date.some((eventDate) => normalizeDate(eventDate) === date),
    );

    if (matchedEvents.length === 0) return;

    setSelectedDate(date);

    // One event only → directly open details
    if (matchedEvents.length === 1) {
      setSelectedEventID(matchedEvents[0]._id);
      return;
    }

    // Multiple events → show event list
    setSelectedEvents(matchedEvents);
    setOpenEventListModal(true);
  };

  return (
    <section
      id="announcements"
      className="relative w-full min-h-screen py-20 sm:py-24 px-4 sm:px-8 bg-slate-50 overflow-hidden flex flex-col justify-center items-center"
    >
      <style>{`
        @keyframes cell-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cell-in { animation: cell-in 0.4s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .cell-in { animation: none !important; }
        }
      `}</style>

      {/* Background Decor */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-[8%] w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35] mask-[radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(16,185,129,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div
        style={{ backgroundImage: `url(${CoverImage})` }}
        className="w-full h-100  absolute top-0"
      >
        <div className="inset-0 absolute bg-slate-100/60 bg-cover bg-center "></div>
      </div>

      {/* Main Container */}
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.15 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12"
      >
        {/* Section Header */}
        <motion.div
          variants={animate.itemVariants}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex mt-5 items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide mb-3">
            <Bell className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Public Events</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            Latest Events &{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Municipal's Event Calendar
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Stay informed with upcoming LGU events, advisories, and community
            programs.
          </p>
        </motion.div>

        {/* ================= 1. CALENDAR ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="w-full bg-white/90 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/40 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-linear-to-br from-emerald-500 to-teal-600 text-white rounded-2xl shadow-md shadow-emerald-500/20">
                <CalendarIcon className="w-6 h-6" />
              </div>
              <div>
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={monthKey}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    {monthNames[currentDate.getMonth()]}{" "}
                    {currentDate.getFullYear()}
                  </motion.h3>
                </AnimatePresence>
                <p className="text-xs text-slate-500 font-medium">
                  Interactive Event Schedule & Important Dates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={prevMonth}
                className="p-2.5 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-all shadow-xs active:scale-95 cursor-pointer"
                aria-label="Previous Month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2.5 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-all shadow-xs active:scale-95 cursor-pointer"
                aria-label="Next Month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={monthKey}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col gap-2 sm:gap-3"
            >
              <div className="grid grid-cols-7 gap-2 text-center">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="py-2 rounded-xl bg-slate-50 text-xs font-bold text-slate-500 tracking-wider uppercase"
                    >
                      {day}
                    </div>
                  ),
                )}
              </div>

              <div className="grid grid-cols-7 gap-2 sm:gap-3">
                {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                  <div
                    key={`empty-${index}`}
                    className="h-14 sm:h-16 rounded-2xl bg-slate-50/40"
                  />
                ))}

                {Array.from({ length: daysInMonth }).map((_, dayIndex) => {
                  const dayNum = dayIndex + 1;
                  const formattedDate = getFormattedDateKey(dayNum);

                  const dayEvents = events.filter((event) =>
                    event.date.some(
                      (eventDate) => normalizeDate(eventDate) === formattedDate,
                    ),
                  );

                  const hasEvent = dayEvents.length > 0;

                  const isToday =
                    isCurrentMonthShown && dayNum === today.getDate();

                  return (
                    <button
                      key={dayNum}
                      onClick={() =>
                        hasEvent && openModalForDate(formattedDate)
                      }
                      disabled={!hasEvent}
                      style={{
                        animationDelay: `${Math.min(dayIndex * 10, 200)}ms`,
                      }}
                      className={`cell-in relative h-14 sm:h-16 rounded-2xl flex flex-col items-center justify-between p-2 text-xs sm:text-sm font-bold transition-all duration-300 ${
                        hasEvent
                          ? `bg-linear-to-br 
                             
                                from-emerald-600 to-teal-600 shadow-emerald-600/20
                            } text-white shadow-lg hover:scale-105 hover:shadow-xl cursor-pointer`
                          : "bg-slate-50/80 text-slate-700 hover:bg-slate-100/80 cursor-default"
                      } ${
                        isToday
                          ? hasEvent
                            ? "ring-2 ring-white ring-offset-2 ring-offset-emerald-600"
                            : "ring-2 ring-emerald-400/70 text-emerald-700 bg-emerald-50"
                          : ""
                      }`}
                    >
                      <span className="self-start text-xs font-semibold opacity-90">
                        {dayNum}
                      </span>

                      {hasEvent && (
                        <div className="w-full flex items-center justify-between gap-1 mt-auto">
                          <span className="hidden sm:inline-block truncate text-[10px] font-medium bg-white/20 backdrop-blur-xs px-1.5 py-0.5 rounded-md">
                            {dayEvents.length}{" "}
                            {dayEvents.length === 1 ? "Event" : "Events"}
                          </span>

                          <span className="relative flex h-2 w-2 shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/70 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                          </span>
                        </div>
                      )}

                      {isToday && !hasEvent && (
                        <span className="text-[9px] font-bold uppercase tracking-wide text-emerald-600">
                          Today
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 font-medium">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                <span>Community / Development</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                <span>Urgent Advisory</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Pin className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>Pinned Notice</span>
              </div>
            </div>
            <span className="font-semibold text-slate-700">
              {events.length} Total Events
            </span>
          </div>
        </motion.div>

        {/* ================= 2. BULLETIN ANNOUNCEMENTS ================= */}
        <div className="flex flex-col gap-6">
          <motion.div
            variants={animate.itemVariants}
            className="flex justify-between items-center"
          >
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Official Events
              </h3>
              <p className="text-xs text-slate-500">
                Official municipal events
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((item) =>
              loading ? (
                <>
                  <div className="w-full h-30 rounded-2xl animate-pulse bg-slate-300 shadow-2xl"></div>
                  <div className="w-full h-30 rounded-2xl animate-pulse bg-slate-300 shadow-2xl"></div>
                  <div className="w-full h-30 rounded-2xl animate-pulse bg-slate-300 shadow-2xl"></div>
                </>
              ) : (
                <AnnouncementCard
                  openEventModal={() => {
                    setSelectedEventID(item._id);
                  }}
                  key={item._id}
                  image={item.optimizedImageUrl ?? item.imageUrl ?? undefined}
                  title={item.title}
                  dateDisplay={formatEventDate(item.date[0])}
                  desc={item.desc}
                  pinnedNote={item.pinnedNote}
                />
              ),
            )}
          </div>
        </div>
      </motion.div>
      {/* ================= 3. POPUP MODAL FOR EVENT LIST ================= */}

      <AnimatePresence>
        {openEventListModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleCloseEventListModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[85vh] overflow-hidden bg-white rounded-3xl shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    Events
                  </p>

                  <h3 className="text-xl font-black text-slate-900">
                    {selectedDate
                      ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                          "en-US",
                          {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          },
                        )
                      : "Selected Date"}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    {selectedEvents.length}{" "}
                    {selectedEvents.length === 1 ? "event" : "events"} scheduled
                  </p>
                </div>

                <button
                  onClick={() => setOpenEventListModal(false)}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  aria-label="Close event list"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Event List */}
              <div className="p-5 overflow-y-auto max-h-[65vh] space-y-3">
                {selectedEvents.map((event) => (
                  <button
                    key={event._id}
                    onClick={() => {
                      setOpenEventListModal(false);
                      setSelectedEventID(event._id);
                    }}
                    className="w-full text-left group p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      {/* Image */}
                      <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-slate-100">
                        {event.optimizedImageUrl || event.imageUrl ? (
                          <img
                            src={
                              event.optimizedImageUrl ?? event.imageUrl ?? ""
                            }
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <CalendarIcon className="w-6 h-6 text-slate-400" />
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-sm sm:text-base text-slate-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                          {event.title}
                        </h4>

                        {event.time && (
                          <p className="mt-1 text-xs text-slate-500">
                            {event.time}
                          </p>
                        )}

                        {event.location && (
                          <p className="mt-1 text-xs text-slate-500 truncate">
                            {event.location}
                          </p>
                        )}
                      </div>

                      <ArrowRight className="w-4 h-4 shrink-0 mt-1 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 3. POPUP MODAL FOR EVENT DETAILS ================= */}
      <div>
        {openEventModal && selectedEvent && (
          <AnnouncementModal
            event={selectedEvent}
            closeEventModal={handleCloseEventModal}
          />
        )}
      </div>

      {/* ================= 4. LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW ================= */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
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
