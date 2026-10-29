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
  X,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";

import toast from "react-hot-toast";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import DeleteModal from "./components/DeleteModal";

import { getNewsById, type News } from "@/axios/news/news-api";
import { IoNotificationsSharp } from "react-icons/io5";
import {
  deleteEmployee,
  fetchFreshEmployees,
  getCachedEmployees,
  isEmployeeCacheStale,
  type Employee,
} from "@/axios/employee/employee-api";
import {
  fetchFreshDepartment,
  getCachedDepartment,
  isDepartmentCacheStale,
  type Department,
} from "@/axios/department/departement-api";

export default function AdminNews() {
  const animate = useInOutAnimation();

  // State of data
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [department, setDepartment] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // State of modal
  const [openAddModal, setOpenAddModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<News>();

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteEmployeeId, setDeleteEmployeeId] = useState("");
  const [deleteEmployeeName, setDeleteEmployeeName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchEmployee = async () => {
    try {
      const response = await fetchFreshEmployees();

      setEmployees((currentEmployee) => {
        const currentData = JSON.stringify(currentEmployee);
        const freshData = JSON.stringify(response.data);

        if (currentData === freshData) {
          return currentEmployee;
        }

        return response.data;
      });
    } catch (error) {
      console.error("Failed to load news:", error);
    } finally {
      setLoading(false);
    }
  };
  // Fetch Employee with Cache
  useEffect(() => {
    let isMounted = true;

    const loadEmployee = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedEmployee = getCachedEmployees();

        if (cachedEmployee && isMounted) {
          // Show cached events immediately
          setEmployees(cachedEmployee);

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

        const shouldRevalidate = !cachedEmployee || isEmployeeCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshEmployees();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setEmployees((currentEmployees) => {
          const currentData = JSON.stringify(currentEmployees);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentEmployees;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load employees data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedEmployees && isMounted) {
          toast.error("Failed to load employees.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadEmployee();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch of Department with Cache
  useEffect(() => {
    let isMounted = true;

    const loadDepartment = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedDepartment = getCachedDepartment();

        if (cachedDepartment && isMounted) {
          // Show cached events immediately
          setDepartment(cachedDepartment);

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

        const shouldRevalidate = !cachedDepartment || isDepartmentCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshDepartment();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setDepartment((currentDepartment) => {
          const currentData = JSON.stringify(currentDepartment);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentDepartment;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load departments data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedDepartment && isMounted) {
          toast.error("Failed to load news.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDepartment();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetched selected news
  useEffect(() => {
    if (!selectedEmployeeId) return;

    const fetchSelectedNews = async () => {
      try {
        const response = await getNewsById(selectedEmployeeId);
        setSelectedEmployee(response.data);
      } catch (error) {
        console.error("Failed to fetch selected news:", error);
      }
    };

    fetchSelectedNews();
  }, [selectedEmployeeId]);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter & Search Logic
  const filteredEmployee = useMemo(() => {
    return employees.filter((item) => {
      const matchesSearch =
        item.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.position.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        typeFilter === "All" || item.departmentId.department === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter, employees]);

  // Pagination
  const totalPages = Math.ceil(filteredEmployee.length / itemsPerPage) || 1;
  const paginatedEmployee = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEmployee.slice(start, start + itemsPerPage);
  }, [filteredEmployee, currentPage]);
  const totalNews = filteredEmployee.length;

  // Action handlers
  const handleOpenModal = () => {
    setOpenAddModal(!openAddModal);
  };

  const handleCloseEventModal = () => {
    setOpenAddModal(false);
    setSelectedEmployee(undefined);
    setSelectedEmployeeId("");
  };

  const handleEditEmployee = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedEmployeeId(id);
  };
  const handleDeleteEmployee = (
    e: React.MouseEvent,
    id: string,
    title: string,
  ) => {
    e.stopPropagation();

    setDeleteEmployeeId(id);
    setDeleteEmployeeName(title);
    setOpenDeleteModal(true);
  };
  const handleConfirmDelete = async () => {
    if (!deleteEmployeeId) return;

    try {
      setIsDeleting(true);

      const response = await deleteEmployee(deleteEmployeeId);

      if (!response.success) {
        throw new Error(response.message || "Failed to delete reel item.");
      }

      // Remove immediately from UI
      setEmployees((prev) =>
        prev.filter((emp) => emp._id !== deleteEmployeeId),
      );

      setOpenDeleteModal(false);
      setDeleteEmployeeId("");
      setDeleteEmployeeName("");

      // Revalidate cache/backend data
      await fetchEmployee();

      toast.success(response.message || "Reel item deleted successfully.");
    } catch (error) {
      console.error("Failed to delete reel item:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete legislative item.",
      );
    } finally {
      setIsDeleting(false);
    }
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
                    Municipal Employees Overview
                  </h2>
                  <p className="text-xs text-emerald-100/80">
                    Manage and publish LGU employee information to keep the
                    people of Lupi informed about municipal personnel and their
                    respective departments.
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
                  LGU Employees
                </h3>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <div className="relative w-full sm:w-60">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search employee..."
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
                    {department.map((dep) => (
                      <option key={dep._id} value={dep.department}>
                        {dep.department}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Add New Project Button */}
                <button
                  onClick={handleOpenModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Employee</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/50">
              <table className="w-full text-left border-collapse min-w-220">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-4 px-5">Profile</th>
                    <th className="py-4 px-5">Employee Name</th>
                    <th className="py-4 px-5">Position</th>
                    <th className="py-4 px-5">Department</th>
                    <th className="py-4 px-5">Address</th>

                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-xs sm:text-sm bg-white">
                  <AnimatePresence mode="wait">
                    {paginatedEmployee.length > 0 ? (
                      paginatedEmployee.map((emp) => (
                        <motion.tr
                          key={emp._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-slate-50 transition-colors group"
                        >
                          <td className="py-4 px-5 text-slate-600 font-medium whitespace-nowrap">
                            <img
                              onClick={() => setLightboxImage(emp.imageUrl)}
                              className=" w-20 rounded-2xl   cursor-pointer"
                              src={emp.imageUrl || undefined}
                              alt={emp.employeeName}
                            />
                          </td>
                          <td className="py-4 px-5 max-w-xs">
                            <div className="flex flex-col gap-1">
                              <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                                {emp.employeeName}
                              </h4>
                            </div>
                          </td>

                          <td className="py-4 px-5 font-semibold text-slate-700 whitespace-nowrap">
                            {emp.position}
                          </td>

                          <td className="py-4 px-5 font-semibold text-slate-700 wrap">
                            {emp.departmentId.department}
                          </td>
                          <td className="py-4 px-5 font-semibold text-slate-700 whitespace-nowrap">
                            {emp.address}
                          </td>

                          {/* Action Buttons */}
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={(e) => handleEditEmployee(e, emp._id)}
                                className="p-2 rounded-xl text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                                title="Edit News"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) =>
                                  handleDeleteEmployee(
                                    e,
                                    emp._id,
                                    emp.employeeName,
                                  )
                                }
                                className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 active:scale-95 transition-all cursor-pointer"
                                title="Delete News"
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
                            No municipal employees match your search.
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
                  <strong className="text-slate-800">{totalPages}</strong> ·{" "}
                  <strong className="text-slate-800">{totalNews}</strong> news
                  article in total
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
            onEmployeeAdded={fetchEmployee}
            closeModal={handleOpenModal}
          />
        )}
      </div>

      {/* EDIT MODAL FOR EVENT DETAILS */}
      <div>
        {selectedEmployee && (
          <EditModal
            news={selectedEmployee}
            onReelUpdated={fetchEmployee}
            closeModal={handleCloseEventModal}
          />
        )}
      </div>
      {/* DELETE MODAL CONFIRMATION */}
      <AnimatePresence>
        {openDeleteModal && (
          <DeleteModal
            isDeleting={isDeleting}
            legislative={deleteEmployeeName}
            setDeleteLegislative={() => {
              if (isDeleting) return;

              setOpenDeleteModal(false);
              setDeleteEmployeeId("");
              setDeleteEmployeeName("");
            }}
            handleConfirmDelete={handleConfirmDelete}
          />
        )}
      </AnimatePresence>
      {/* ================= 4. LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW ================= */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-60 bg-slate-100/20 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-slate-950 transition-colors cursor-pointer"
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
    </>
  );
}
