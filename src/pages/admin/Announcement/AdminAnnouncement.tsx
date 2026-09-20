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
import { IoAdd } from "react-icons/io5";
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
  const [error, setError] = useState<string | null>(null);
  const [openEventModal, setOpenEventModal] = useState(false);
  const [selectedEventID, setSelectedEventID] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<Event>();

  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const [openUpdateModal, setOpenUpdateModal] = useState(false);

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
      setError(null);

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

      setError("Failed to load announcements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        setError(null);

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

        setError(null);
      } catch (error) {
        console.error("Failed to load announcements:", error);

        if (isMounted) {
          setError("Failed to load announcements.");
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
        setError(null);

        const response = await getEventById(selectedEventID);

        setSelectedEvent(response.data);
        setOpenEventModal(true);
      } catch (error) {
        console.error("Failed to fetch selected event:", error);
        setError("Failed to load event details.");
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

      {/* Main Container */}
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.15 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8"
      >
        {/* Section Header */}
        <motion.div
          variants={animate.itemVariants}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex mt-5 items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide mb-3">
            <Bell className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Public Updates & Events</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            Latest Announcements &{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Municipal Calendar
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Stay informed with upcoming LGU events, advisories, and community
            programs.
          </p>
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
                  placeholder="Search announcements..."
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
                <span>Add New</span>
                <IoAdd className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
              </button>
            </div>
          </motion.div>

          {/* TABLE CONTAINER */}
          <div className=" bg-slate-50 rounded-3xl border border-slate-200/80 shadow-xs ">
            <div className="">
              <table className=" text-left border-collapse ">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-4 px-6">Announcement / Event</th>
                    <th className="py-4 px-4">Date</th>
                    <th className="py-4">Pinned Note</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {loading ? (
                    /* Loading Skeleton State */
                    Array.from({ length: 4 }).map((_, index) => (
                      <tr key={index} className="animate-pulse">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3.5">
                            <div className="w-12 h-12 rounded-xl bg-slate-200 shrink-0" />
                            <div className="space-y-2 flex-1">
                              <div className="h-4 bg-slate-200 rounded w-3/4" />
                              <div className="h-3 bg-slate-100 rounded w-1/2" />
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="h-4 bg-slate-200 rounded w-24" />
                        </td>
                        <td className="py-4 px-4">
                          <div className="h-4 bg-slate-200 rounded w-20" />
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="h-8 w-16 bg-slate-200 rounded-lg ml-auto" />
                        </td>
                      </tr>
                    ))
                  ) : paginatedEvents.length > 0 ? (
                    paginatedEvents.map((item) => (
                      <tr
                        key={item._id}
                        className="group hover:bg-emerald-50/40 transition-colors duration-150 cursor-pointer"
                      >
                        {/* Event Thumbnail & Title/Desc */}
                        <td className="py-4 px-6 max-w-[320px]">
                          <div className="flex items-center gap-3.5">
                            <div className="w-12 h-12 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs relative">
                              {item.optimizedImageUrl || item.imageUrl ? (
                                <img
                                  src={
                                    item.optimizedImageUrl ??
                                    item.imageUrl ??
                                    ""
                                  }
                                  alt={item.title}
                                  onClick={() =>
                                    setLightboxImage(item.optimizedImageUrl)
                                  }
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                                  <CalendarIcon className="w-5 h-5" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                                {item.title}
                              </h4>
                              {item.desc ? (
                                <p className="text-xs text-slate-500 truncate mt-0.5">
                                  {item.desc}
                                </p>
                              ) : (
                                <span className="text-xs text-slate-400 italic">
                                  No description
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200/60">
                            <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                            {item.date.map((data, idx) => (
                              <span
                                key={idx}
                              >{`${formatEventDate(data) + ","}`}</span>
                            ))}
                          </span>
                        </td>

                        {/* Pinned Note / Tag */}
                        <td className="py-4 w-full">
                          {item.pinnedNote ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-lg">
                              {item.pinnedNote}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400 italic">
                              None
                            </span>
                          )}
                        </td>

                        {/* Action Buttons */}
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => handleEditEvent(e, item._id)}
                              className="p-2 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors duration-150 cursor-pointer"
                              title="Edit Announcement"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) =>
                                handleDeleteEvent(e, item._id, item.title)
                              }
                              className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors duration-150 cursor-pointer"
                              title="Delete Announcement"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    /* Empty State */
                    <tr>
                      <td
                        colSpan={4}
                        className="py-12 text-center text-slate-400 text-sm"
                      >
                        {searchQuery
                          ? `No announcements found matching "${searchQuery}"`
                          : "No announcements available at the moment."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <div>
                Showing{" "}
                <strong className="text-slate-900 font-semibold">
                  {filteredEvents.length > 0
                    ? (currentPage - 1) * itemsPerPage + 1
                    : 0}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-900 font-semibold">
                  {Math.min(currentPage * itemsPerPage, filteredEvents.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-900 font-semibold">
                  {filteredEvents.length}
                </strong>{" "}
                entries
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1 px-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`min-w-7 h-7 rounded-md font-semibold text-xs transition-all cursor-pointer ${
                          currentPage === page
                            ? "bg-emerald-600 text-white shadow-2xs"
                            : "text-slate-600 hover:bg-slate-200/60"
                        }`}
                      >
                        {page}
                      </button>
                    ),
                  )}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={
                    currentPage === totalPages || filteredEvents.length === 0
                  }
                  className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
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
