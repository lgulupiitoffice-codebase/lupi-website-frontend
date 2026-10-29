import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Plus,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";

import toast from "react-hot-toast";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import DeleteModal from "./components/DeleteModal";
import {
  deleteLegislative,
  fetchFreshLegislative,
  getCachedLegislatives,
  getLegislativeById,
  isLegislativeCacheStale,
  type Legislative,
} from "@/axios/legislative/legislative-api";
import { IoNotificationsSharp } from "react-icons/io5";

export default function AdminSanggunian() {
  const animate = useInOutAnimation();

  // State of data
  const [legislativeData, setLegislativeData] = useState<Legislative[]>([]);
  const [loading, setLoading] = useState(true);

  // State of modal
  const [openAddModal, setOpenAddModal] = useState(false);
  const [selectedLegislativeId, setSelectedLegislativeId] = useState("");
  const [selectedLegislative, setSelectedLegislative] = useState<Legislative>();

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLegislativeId, setDeleteLegislativeId] = useState("");
  const [deleteLegislativeTitle, setDeleteLegislativeTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchLegislativeData = async () => {
    try {
      const response = await fetchFreshLegislative();

      setLegislativeData((currentLegislative) => {
        const currentData = JSON.stringify(currentLegislative);
        const freshData = JSON.stringify(response.data);

        if (currentData === freshData) {
          return currentLegislative;
        }

        return response.data;
      });
    } catch (error) {
      console.error("Failed to load legislative data:", error);
    } finally {
      setLoading(false);
    }
  };
  // Fetch of Legislative Data with Cache
  useEffect(() => {
    let isMounted = true;

    const loadLegislativeData = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedLegislative = getCachedLegislatives();

        if (cachedLegislative && isMounted) {
          // Show cached events immediately
          setLegislativeData(cachedLegislative);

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
          !cachedLegislative || isLegislativeCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshLegislative();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setLegislativeData((currentLegislative) => {
          const currentData = JSON.stringify(currentLegislative);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentLegislative;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load legislative data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedLegislatives && isMounted) {
          toast.error("Failed to load legislative.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadLegislativeData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetched selected legislative
  useEffect(() => {
    if (!selectedLegislativeId) return;

    const fetchSelectedLegislative = async () => {
      try {
        const response = await getLegislativeById(selectedLegislativeId);

        setSelectedLegislative(response.data);
      } catch (error) {
        console.error("Failed to fetch selected legislative:", error);
      }
    };

    fetchSelectedLegislative();
  }, [selectedLegislativeId]);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter & Search Logic
  const filteredLegislatives = useMemo(() => {
    return legislativeData.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        new Date(item.dateEnacted)
          .getFullYear()
          .toString()
          .includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter, legislativeData]);

  // Pagination
  const totalPages = Math.ceil(filteredLegislatives.length / itemsPerPage) || 1;
  const paginatedLegislatives = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredLegislatives.slice(start, start + itemsPerPage);
  }, [filteredLegislatives, currentPage]);

  // Action handlers
  const handleOpenModal = () => {
    setOpenAddModal(!openAddModal);
  };

  const handleCloseEventModal = () => {
    setOpenAddModal(false);
    setSelectedLegislative(undefined);
    setSelectedLegislativeId("");
  };

  const handleEditProject = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedLegislativeId(id);
  };
  const handleDeleteEvent = (
    e: React.MouseEvent,
    id: string,
    title: string,
  ) => {
    e.stopPropagation();

    setDeleteLegislativeId(id);
    setDeleteLegislativeTitle(title);
    setOpenDeleteModal(true);
  };
  const handleConfirmDelete = async () => {
    if (!deleteLegislativeId) return;

    try {
      setIsDeleting(true);

      const response = await deleteLegislative(deleteLegislativeId);

      if (!response.success) {
        throw new Error(
          response.message || "Failed to delete legislative item.",
        );
      }

      // Remove immediately from UI
      setLegislativeData((prev) =>
        prev.filter((legislative) => legislative._id !== deleteLegislativeId),
      );

      setOpenDeleteModal(false);
      setDeleteLegislativeId("");
      setDeleteLegislativeTitle("");

      // Revalidate cache/backend data
      await fetchLegislativeData();

      toast.success(
        response.message || "Legislative item deleted successfully.",
      );
    } catch (error) {
      console.error("Failed to delete legislative item:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete legislative item.",
      );
    } finally {
      setIsDeleting(false);
    }
  };
  // Format Date
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };
  if (!loading) {
    console.log("Successfully fetched");
  }

  return (
    <>
      <section
        id="transparency"
        className="relative w-full min-h-screen py-12 px-4 sm:px-8 bg-slate-50 text-slate-800 overflow-hidden flex flex-col justify-center items-center"
      >
        {/* Soft Light Background Accent */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-200 h-120 bg-linear-to-tr from-emerald-200/40 via-teal-100/30 to-sky-200/40 rounded-full blur-3xl pointer-events-none" />

        {/* Main Container */}
        <motion.div
          variants={animate.containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.15 }}
          className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-14"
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
                    Legislative Documents
                  </h2>
                  <p className="text-xs text-emerald-100/80">
                    Manage and publish municipal ordinances and resolutions to
                    provide residents of Lupi with easy access to legislative
                    records, local policies, and official government documents.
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

          {/* ================= 2. TRANSPARENCY LEGISLATIVE DATA TABLE ================= */}
          <motion.div
            variants={animate.itemVariants}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 flex flex-col gap-6"
          >
            {/* Header Controls & Add Button */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Open Data Portal</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Municipal Legislative Data
                </h3>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <div className="relative w-full sm:w-60">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search ordinance or resolution..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  />
                </div>

                <div className="relative w-full sm:w-36">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  <select
                    value={typeFilter}
                    onChange={(e) => {
                      setTypeFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-9 pr-8 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-all"
                  >
                    <option value="All">All Data</option>
                    <option value="ordinance">Ordinance</option>
                    <option value="resolution">Resolution</option>
                  </select>
                </div>

                {/* Add New Project Button */}
                <button
                  onClick={handleOpenModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Ordinance / Resolution</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/50">
              <table className="w-full text-left border-collapse min-w-220">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-4 px-5">Legislative Details</th>
                    <th className="py-4 px-5">Author</th>
                    <th className="py-4 px-5">Date Enacted</th>
                    <th className="py-4 px-5">Type</th>
                    <th className="py-4 px-5">Document</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-xs sm:text-sm bg-white">
                  <AnimatePresence mode="wait">
                    {paginatedLegislatives.length > 0 ? (
                      paginatedLegislatives.map((legislative) => (
                        <motion.tr
                          key={legislative._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-slate-50 transition-colors group"
                        >
                          <td className="py-4 px-5 max-w-xs">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                                {legislative.no}
                              </span>
                              <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                                {legislative.title}
                              </h4>
                              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                {legislative.category}
                              </p>
                            </div>
                          </td>

                          <td className="py-4 px-5 font-semibold text-slate-700 whitespace-nowrap">
                            {legislative.author}
                          </td>

                          <td className="py-4 px-5 font-extrabold text-slate-900 whitespace-nowrap">
                            {formatDate(legislative.dateEnacted)}
                          </td>

                          <td className="py-4 px-5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border shadow-2xs ${
                                legislative.type === "ordinance"
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-sky-50 text-sky-700 border-sky-200"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  legislative.type === "ordinance"
                                    ? "bg-emerald-500"
                                    : "bg-sky-500 animate-pulse"
                                }`}
                              />
                              {legislative.type.toLocaleUpperCase()}
                            </span>
                          </td>

                          <td className="py-4 px-5 text-slate-600 font-medium whitespace-nowrap">
                            <a
                              href={legislative.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 text-xs font-bold shadow-md transition-all cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View PDF</span>
                            </a>
                          </td>

                          {/* Action Buttons */}
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={(e) =>
                                  handleEditProject(e, legislative._id)
                                }
                                className="p-2 rounded-xl text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                                title="Edit Project"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) =>
                                  handleDeleteEvent(
                                    e,
                                    legislative._id,
                                    legislative.title,
                                  )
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
                            No municipal projects match your search.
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
          </motion.div>
        </motion.div>
      </section>

      {/* ADD MODAL FOR EVENT DETAILS */}
      <div>
        {openAddModal && (
          <AddModal
            onLegislativeCreated={fetchLegislativeData}
            closeModal={handleOpenModal}
          />
        )}
      </div>

      {/* EDIT MODAL FOR EVENT DETAILS */}
      <div>
        {selectedLegislative && (
          <EditModal
            legislative={selectedLegislative}
            onLegislativeUpdated={fetchLegislativeData}
            closeModal={handleCloseEventModal}
          />
        )}
      </div>
      {/* DELETE MODAL CONFIRMATION */}
      <AnimatePresence>
        {openDeleteModal && (
          <DeleteModal
            isDeleting={isDeleting}
            legislative={deleteLegislativeTitle}
            setDeleteLegislative={() => {
              if (isDeleting) return;

              setOpenDeleteModal(false);
              setDeleteLegislativeId("");
              setDeleteLegislativeTitle("");
            }}
            handleConfirmDelete={handleConfirmDelete}
          />
        )}
      </AnimatePresence>
    </>
  );
}
