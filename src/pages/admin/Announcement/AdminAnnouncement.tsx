import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Calendar as CalendarIcon,
  ArrowRight,
  Bell,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import {
  fetchFreshEvents,
  getCachedEvents,
  isEventsCacheStale,
  getEventById,
  type Event,
  deleteEvent,
} from "@/axios/events/event-api";
import { IoAdd, IoNotificationsSharp } from "react-icons/io5";
import EditModal from "./components/EditModal";
import LightBoxImage from "./components/LightBoxImage";
import AddModal from "./components/AddModal";
import DeleteModal from "./components/DeleteModal";
import toast from "react-hot-toast";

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
  images?: string[];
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

  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const [deleteEventId, setDeleteEventId] = useState("");
  const [deleteEventTitle, setDeleteEventTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Search & Pagination States for Main Table
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Selected date for event modal popup
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const fetchEvents = async () => {
    try {
      const response = await fetchFreshEvents();

      setEvents((currentEvents) => {
        const currentData = JSON.stringify(currentEvents);
        const freshData = JSON.stringify(response.data);

        if (currentData === freshData) {
          return currentEvents;
        }

        return response.data;
      });
    } catch (error) {
      console.error("Failed to load announcements:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        const cachedEvents = getCachedEvents();

        if (cachedEvents && isMounted) {
          setEvents(cachedEvents);
          setLoading(false);
        } else if (isMounted) {
          setLoading(true);
        }

        const shouldRevalidate = !cachedEvents || isEventsCacheStale();

        if (!shouldRevalidate) {
          return;
        }

        const response = await fetchFreshEvents();

        if (!isMounted) return;

        setEvents((currentEvents) => {
          const currentData = JSON.stringify(currentEvents);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentEvents;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load announcements:", error);

        if (isMounted) {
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
      }
    };

    fetchSelectedEvent();
  }, [selectedEventID]);

  // Filtered Events based on search bar query
  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events;
    const query = searchQuery.toLowerCase();
    return events.filter(
      (item) =>
        item.title?.toLowerCase().includes(query) ||
        item.desc?.toLowerCase().includes(query) ||
        item.pinnedNote?.toLowerCase().includes(query),
    );
  }, [events, searchQuery]);

  // Handle Search Input Change (resets to Page 1)
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Pagination Calculations
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage) || 1;
  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(start, start + itemsPerPage);
  }, [filteredEvents, currentPage, itemsPerPage]);

  // Action handlers
  const handleOpenModal = () => {
    setOpenAddModal(!openAddModal);
  };
  const handleEditEvent = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedEventID(id);
  };

  const handleDeleteEvent = (
    e: React.MouseEvent,
    id: string,
    title: string,
  ) => {
    e.stopPropagation();

    setDeleteEventId(id);
    setDeleteEventTitle(title);
    setOpenDeleteModal(true);
  };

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

  const formatEventDate = (date: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleConfirmDelete = async () => {
    if (!deleteEventId) return;

    try {
      setIsDeleting(true);

      const response = await deleteEvent(deleteEventId);

      if (!response.success) {
        throw new Error(response.message || "Failed to delete event.");
      }

      // Remove immediately from UI
      setEvents((prev) => prev.filter((event) => event._id !== deleteEventId));

      setOpenDeleteModal(false);
      setDeleteEventId("");
      setDeleteEventTitle("");

      // Revalidate cache/backend data
      await fetchEvents();

      toast.success(response.message || "Event deleted successfully.");
    } catch (error) {
      console.error("Failed to delete event:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to delete event.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section
      id="announcements"
      className="relative w-full min-h-screen py-12 px-4 sm:px-8 bg-slate-50 overflow-hidden flex flex-col justify-center items-center"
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

      {/* Main Container */}
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.15 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8"
      >
        {/* Hero Banner  */}
        <motion.div
          variants={animate.itemVariants}
          className="w-full relative rounded-3xl overflow-hidden background-emerald shadow-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/20 text-emerald-300 backdrop-blur-md">
                <IoNotificationsSharp className="text-2xl animate-pulse" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                  Municipal Events Overview
                </h2>
                <p className="text-xs text-emerald-100/80">
                  Manage and publish municipal events to keep the people of Lupi
                  informed about the latest events and community activities.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-400/30 text-xs font-semibold text-emerald-300 backdrop-blur-md w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              System Live
            </span>
          </div>

          {/* Decorative Overlay Pattern */}
        </motion.div>

        {/* ================= EVENTS SECTION ================= */}
        <div className="flex flex-col gap-4">
          <motion.div
            variants={animate.itemVariants}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Official Events
              </h3>
              <p className="text-xs text-slate-500">Manage municipal events</p>
            </div>

            <div className="flex items-center gap-3">
              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search events..."
                  className="w-full pl-10 pr-9 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Add Button */}
              <button
                onClick={handleOpenModal}
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all px-4 py-2.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <span>Add Event</span>
                <IoAdd className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
              </button>
            </div>
          </motion.div>

          {/* TABLE CONTAINER */}
          {/* Table */}
          <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/50">
            <table className="w-full text-left border-collapse min-w-220">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-5">Cover Image</th>
                  <th className="py-4 px-5">Event Details</th>
                  <th className="py-4 px-5">Location</th>
                  <th className="py-4 px-5">Date</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-xs sm:text-sm bg-white">
                <AnimatePresence mode="wait">
                  {paginatedEvents.length > 0 ? (
                    paginatedEvents.map((event) => (
                      <motion.tr
                        key={event._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="hover:bg-slate-50 transition-colors group"
                      >
                        <td className="py-4 px-3 max-w-xs">
                          <div className="">
                            <img
                              src={event.imageUrl || undefined}
                              className=" w-20 rounded-2xl  cursor-pointer"
                              alt={event.title}
                              onClick={() => setLightboxImage(event.imageUrl)}
                            />
                          </div>
                        </td>
                        <td className="py-4 px-5 max-w-xs">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                              {event.date.map((e) => (
                                <span>{formatEventDate(e) + " , "}</span>
                              ))}
                            </span>
                            <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                              {event.title}
                            </h4>
                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                              {event.desc}
                            </p>
                          </div>
                        </td>

                        <td className="py-4 px-5 whitespace-wrap ">
                          {event.location}
                        </td>

                        <td className="py-4 px-5 text-slate-600 font-medium whitespace-nowrap">
                          {event.time}
                        </td>

                        {/* Action Buttons */}
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={(e) => handleEditEvent(e, event._id)}
                              className="p-2 rounded-xl text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                              title="Edit Project"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) =>
                                handleDeleteEvent(e, event._id, event.title)
                              }
                              className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 active:scale-95 transition-all cursor-pointer"
                              title="Delete Project"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 text-center text-slate-400"
                      >
                        <p className="text-sm font-semibold">
                          No municipal events match your search.
                        </p>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
              <span>
                Showing page{" "}
                <strong className="text-slate-800">{currentPage}</strong> of{" "}
                <strong className="text-slate-800">{totalPages}</strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* POPUP MODAL FOR EVENT LIST TABLE */}
      <AnimatePresence>
        {openEventListModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={handleCloseEventListModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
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

      {/* ADD MODAL FOR EVENT DETAILS */}
      <div>
        {openAddModal && (
          <AddModal onEventCreated={fetchEvents} closeModal={handleOpenModal} />
        )}
      </div>
      {/* DELETE MODAL CONFIRMATION */}
      <AnimatePresence>
        {openDeleteModal && (
          <DeleteModal
            isDeleting={isDeleting}
            event={deleteEventTitle}
            setDeleteEvent={() => {
              if (isDeleting) return;

              setOpenDeleteModal(false);
              setDeleteEventId("");
              setDeleteEventTitle("");
            }}
            handleConfirmDelete={handleConfirmDelete}
          />
        )}
      </AnimatePresence>

      {/* EDIT MODAL FOR EVENT DETAILS */}
      <div>
        {openEventModal && selectedEvent && (
          <EditModal
            event={selectedEvent}
            closeEventModal={handleCloseEventModal}
            onEventUpdated={fetchEvents}
          />
        )}
      </div>

      {/* LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW */}
      <AnimatePresence>
        {lightboxImage && (
          <LightBoxImage
            setLightboxImage={() => setLightboxImage(null)}
            lightboxImage={lightboxImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
