import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2,
  FileSpreadsheet,
  Plus,
  Pencil,
  Trash2,
  Users,
  Award,
  UserCheck,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import { deleteProject } from "@/axios/project/project-api";
import toast from "react-hot-toast";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import DeleteModal from "./components/DeleteModal";
import {
  deleteBarangay,
  fetchFreshBarangay,
  getBarangayById,
  getCachedBarangay,
  isBarangayCacheStale,
  type Barangay,
} from "@/axios/barangay/barangay-api";
import LightBoxImage from "./components/LightBoxImage";
import { IoNotificationsSharp } from "react-icons/io5";

export interface ProjectItem {
  id: number;
  name: string;
  category: string;
  description: string;
  contractor: string;
  cost: number;
  status: "Completed" | "On-going" | "Planning";
  completionDate: string;
}

export default function AdminBarangay() {
  const animate = useInOutAnimation();

  // State of data
  const [barangay, setBarangay] = useState<Barangay[]>([]);
  const [loading, setLoading] = useState(true);
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // State of modal
  const [openAddModal, setOpenAddModal] = useState(false);
  const [selectedBarangayId, setSelectedBarangayId] = useState("");
  const [selectedBarangay, setSelectedBarangay] = useState<Barangay>();

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteBarangayId, setDeleteBarangayId] = useState("");
  const [deleteBarangayTitle, setDeleteBarangayTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchBarangay = async () => {
    try {
      const response = await fetchFreshBarangay();

      setBarangay((currentBarangay) => {
        const currentData = JSON.stringify(currentBarangay);
        const freshData = JSON.stringify(response.data);

        if (currentData === freshData) {
          return currentBarangay;
        }

        return response.data;
      });
    } catch (error) {
      console.error("Failed to load barangay:", error);
    } finally {
      setLoading(false);
    }
  };
  // Fetch of Barangay
  useEffect(() => {
    let isMounted = true;

    const loadBarangay = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedBarangay = getCachedBarangay();

        if (cachedBarangay && isMounted) {
          // Show cached events immediately
          setBarangay(cachedBarangay);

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

        const shouldRevalidate = !cachedBarangay || isBarangayCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshBarangay();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setBarangay((currentBarangay) => {
          const currentData = JSON.stringify(currentBarangay);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentBarangay;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load barangay data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedBarangay && isMounted) {
          toast.error("Failed to load barangay");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadBarangay();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetched selected project
  useEffect(() => {
    if (!selectedBarangayId) return;

    const fetchSelectedBarangay = async () => {
      try {
        const response = await getBarangayById(selectedBarangayId);

        setSelectedBarangay(response.data);
      } catch (error) {
        console.error("Failed to fetch selected event:", error);
      }
    };

    fetchSelectedBarangay();
  }, [selectedBarangayId]);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Statistics Aggregations
  const totalBarangaysCount = barangay.length;
  const totalResidentsCount = useMemo(
    () => barangay.reduce((acc, curr) => acc + curr.population, 0),
    [barangay],
  );
  const activeCaptainsCount = useMemo(
    () => barangay.filter((b) => b.captain?.trim()).length,
    [barangay],
  );
  const totalOfficialsCount = useMemo(
    () =>
      barangay.reduce(
        (acc, curr) => acc + curr.officials.length + (curr.captain ? 1 : 0),
        0,
      ),
    [barangay],
  );

  // Filter & Search Logic
  const filteredBarangay = useMemo(() => {
    return barangay.filter((item) => {
      const matchesSearch =
        item.barangayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.captain.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    });
  }, [searchTerm, barangay]);

  // Pagination
  const totalPages = Math.ceil(filteredBarangay.length / itemsPerPage) || 1;
  const paginatedBarangay = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBarangay.slice(start, start + itemsPerPage);
  }, [filteredBarangay, currentPage]);

  // Format Date
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Action handlers
  const handleOpenModal = () => {
    setOpenAddModal(!openAddModal);
  };

  const handleCloseEventModal = () => {
    setOpenAddModal(false);
    setSelectedBarangay(undefined);
    setSelectedBarangayId("");
  };

  const handleEditBarangay = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedBarangayId(id);
  };
  const handleDeleteBarangay = (
    e: React.MouseEvent,
    id: string,
    title: string,
  ) => {
    e.stopPropagation();

    setDeleteBarangayId(id);
    setDeleteBarangayTitle(title);
    setOpenDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteBarangayId) return;

    try {
      setIsDeleting(true);

      const response = await deleteBarangay(deleteBarangayId);

      if (!response.success) {
        throw new Error(response.message || "Failed to delete barangay.");
      }

      // Remove immediately from UI
      setBarangay((prev) =>
        prev.filter((barangay) => barangay._id !== deleteBarangayId),
      );

      setOpenDeleteModal(false);
      setDeleteBarangayId("");
      setDeleteBarangayTitle("");

      // Revalidate cache/backend data
      await fetchBarangay();

      toast.success(response.message || "Project deleted successfully.");
    } catch (error) {
      console.error("Failed to delete barangay:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to delete barangay.",
      );
    } finally {
      setIsDeleting(false);
    }
  };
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
                    Barangay Directory
                  </h2>
                  <p className="text-xs text-emerald-100/80">
                    Manage and publish barangay information, local officials,
                    population details, and community services to help Lupi
                    residents stay informed about their respective barangays.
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

          {/* ================= 1. FINANCIAL SUMMARY & 3D ANALYTICS ================= */}
          <div className="">
            {/* Left Side Stat Cards */}
            <motion.div variants={animate.itemVariants} className=" ">
              <div className="grid grid-cols-4 gap-4 w-full ">
                <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-md shadow-slate-200/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Total Barangays
                    </span>
                    <Building2 className="w-4 h-4 text-sky-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900">
                    {totalBarangaysCount}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Monitored developments
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-md shadow-slate-200/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Total Residents
                    </span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-600">
                    {totalResidentsCount}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Total Residents of Lupi
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-md shadow-slate-200/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Active Captain
                    </span>
                    <Award className="w-4 h-4 text-amber-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-amber-600">
                    {activeCaptainsCount}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Elected Barangay Captains
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-md shadow-slate-200/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Total Officials
                    </span>
                    <UserCheck className="w-4 h-4 text-cyan-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-cyan-600">
                    {totalOfficialsCount}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Barangay Elected Officials
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ================= 2. TRANSPARENCY PROJECT DATA TABLE ================= */}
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
                  Municipal Barangay Directory
                </h3>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <div className="relative w-full sm:w-60">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search barangay..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  />
                </div>

                {/* Add New Project Button */}
                <button
                  onClick={handleOpenModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Barangay</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/50">
              <table className="w-full text-left border-collapse min-w-220">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-4 px-5">Cover Image</th>
                    <th className="py-4 px-5">Barangay Details</th>
                    <th className="py-4 px-5">Address</th>
                    <th className="py-4 px-5">Captain</th>
                    <th className="py-4 px-5">Last Updated</th>
                    <th className="py-4 px-5">Households</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-xs sm:text-sm bg-white">
                  <AnimatePresence mode="wait">
                    {paginatedBarangay.length > 0 ? (
                      paginatedBarangay.map((barangay) => (
                        <motion.tr
                          key={barangay._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-slate-50 transition-colors group"
                        >
                          <td className="py-4 px-3 max-w-xs">
                            <div className="">
                              <img
                                src={barangay.imageUrl || undefined}
                                className=" w-20 rounded-2xl  cursor-pointer"
                                alt={barangay.barangayName}
                                onClick={() =>
                                  setLightboxImage(barangay.imageUrl)
                                }
                              />
                            </div>
                          </td>
                          <td className="py-4 px-5 max-w-xs">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                                {barangay.officeHours}
                              </span>
                              <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                                {barangay.barangayName}
                              </h4>
                              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                {barangay.desc}
                              </p>
                            </div>
                          </td>

                          <td className="py-4 px-5 font-semibold text-slate-700 whitespace-nowrap">
                            {barangay.address}
                          </td>

                          <td className="py-4 px-5 font-extrabold text-slate-900 whitespace-nowrap">
                            {barangay.captain}
                          </td>

                          <td className="py-4 px-5 whitespace-nowrap">
                            {formatDate(barangay.dataLastUpdated)}
                          </td>

                          <td className="py-4 px-5 text-slate-600 font-medium whitespace-nowrap">
                            {barangay.household}
                          </td>

                          {/* Action Buttons */}
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={(e) =>
                                  handleEditBarangay(e, barangay._id)
                                }
                                className="p-2 rounded-xl text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                                title="Edit Project"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) =>
                                  handleDeleteBarangay(
                                    e,
                                    barangay._id,
                                    barangay.barangayName,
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
                            No barangay match your search.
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

      {/* ADD MODAL FOR BARANGAY DETAILS */}
      <div>
        {openAddModal && (
          <AddModal
            onBarangayUpdated={fetchBarangay}
            closeModal={handleOpenModal}
          />
        )}
      </div>

      {/* EDIT MODAL FOR BARANGAY DETAILS */}
      <div>
        {selectedBarangay && (
          <EditModal
            barangay={selectedBarangay}
            onBarangayUpdated={fetchBarangay}
            closeModal={handleCloseEventModal}
          />
        )}
      </div>
      {/* DELETE MODAL CONFIRMATION */}
      <AnimatePresence>
        {openDeleteModal && (
          <DeleteModal
            isDeleting={isDeleting}
            barangay={deleteBarangayTitle}
            setDeleteBarangay={() => {
              if (isDeleting) return;

              setOpenDeleteModal(false);
              setDeleteBarangayId("");
              setDeleteBarangayTitle("");
            }}
            handleConfirmDelete={handleConfirmDelete}
          />
        )}
      </AnimatePresence>
      {/* LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW */}
      <AnimatePresence>
        {lightboxImage && (
          <LightBoxImage
            setLightboxImage={() => setLightboxImage(null)}
            lightboxImage={lightboxImage}
          />
        )}
      </AnimatePresence>
    </>
  );
}
