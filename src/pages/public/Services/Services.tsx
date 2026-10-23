import { AnimatePresence, motion } from "framer-motion";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import { FileSpreadsheet, Filter, Search, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  fetchFreshDepartment,
  getCachedDepartment,
  isDepartmentCacheStale,
  type Department,
} from "@/axios/department/departement-api";
import toast from "react-hot-toast";
import {
  fetchFreshService,
  getCachedService,
  getServiceById,
  isServiceCacheStale,
  type Services,
} from "@/axios/services/service-api";
import GuideModal from "./components/GuideModal";

// Interfaces
export interface DownloadableForm {
  title: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
}

export interface ServiceStep {
  stepNo: number;
  title: string;
  description: string;
  officeOrWindow: string;
  duration: string;
}
export interface Reqs {
  title: string;
  reqs: string[];
}
export interface Requirements {
  category: string;
  requirement: Reqs[];
}

export interface LGUService {
  id: string;
  title: string;
  description: string;
  targetClients: string;
  processingTime: string;
  fees: string;
  requirements: Requirements[];
  steps: ServiceStep[];
  downloadableForms: DownloadableForm[];
}

export default function LupiServicesSection() {
  const animate = useInOutAnimation();
  const [department, setDepartment] = useState<Department[]>([]);
  const [service, setService] = useState<Services[]>([]);
  const [loading, setLoading] = useState(true);

  const [showGuide, setShowGuide] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [selectedService, setSelectedService] = useState<Services>();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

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

  // Fetch Service with Cache
  useEffect(() => {
    let isMounted = true;

    const loadService = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedService = getCachedService();

        if (cachedService && isMounted) {
          // Show cached events immediately
          setService(cachedService);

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

        const shouldRevalidate = !cachedService || isServiceCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshService();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setService((currentService) => {
          const currentData = JSON.stringify(currentService);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentService;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load service data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedService && isMounted) {
          toast.error("Failed to load legislative.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadService();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetched selected legislative
  useEffect(() => {
    if (!selectedServiceId) return;

    const fetchSelectedService = async () => {
      try {
        const response = await getServiceById(selectedServiceId);

        setSelectedService(response.data);
      } catch (error) {
        console.error("Failed to fetch selected service:", error);
      }
    };

    fetchSelectedService();
  }, [selectedServiceId]);
  // Filter & Search Logic
  const filteredServices = useMemo(() => {
    return service.filter((item) => {
      const matchesSearch =
        item.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.transaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.classification.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.departmentId.department === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter, service]);

  const handleCloseModal = () => {
    setSelectedService(undefined);
    setSelectedServiceId("");
  };
  const handleOpenGuide = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedServiceId(id);
  };
  return (
    <section
      id="services"
      className="relative w-full min-h-screen py-20 sm:py-28 px-4 sm:px-8 bg-slate-50 text-slate-800 overflow-hidden flex flex-col items-center"
    >
      {/* Background Soft Lighting Gradients */}
      <div className="absolute top-10 left-1/4 w-160 h-120 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-140 h-140 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12"
      >
        {/* ================= 1. HEADER SECTION ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 lg:mt-0 md:mt-0 mt-5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Municipality of Lupi Public Services</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            Offices &{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Citizen's Charter
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Select a municipal department to view its complete list of public
            services, step-by-step procedures, and downloadable application
            forms.
          </p>
        </motion.div>
        <motion.div
          variants={animate.itemVariants}
          className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 flex flex-col gap-6"
        >
          {/* Table Header Controls */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Open Data Portal</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Municipal Projects Directory
              </h3>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>

              <div className="relative w-full sm:w-40">
                <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                  }}
                  className="w-full pl-9 pr-8 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-all"
                >
                  <option value="All">All Department</option>
                  {department.map((dep) => (
                    <option key={dep._id} value={dep.department}>
                      {dep.department}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {/* Table Element */}
          <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/50">
            <table className="w-full text-left border-collapse min-w-200">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-5">Service Name</th>
                  <th className="py-4 px-5">Department</th>
                  <th className="py-4 px-5">Guide & Forms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-xs sm:text-sm bg-white">
                <AnimatePresence mode="wait">
                  {filteredServices.length > 0 ? (
                    filteredServices.map((s) =>
                      loading ? (
                        <tr className="hover:bg-slate-50 transition-colors group">
                          <td className="py-4 px-5 max-w-xs animate-pulse">
                            {" "}
                            No Data to Show
                          </td>
                        </tr>
                      ) : (
                        <motion.tr
                          key={s._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-slate-50 transition-colors group"
                        >
                          {/* Project Name & Description */}
                          <td className="py-4 px-5 max-w-xs">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                                {s.classification}
                              </span>
                              <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                                {s.serviceName}
                              </h4>
                              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                {s.transaction}
                              </p>
                            </div>
                          </td>

                          {/* Contractor */}
                          <td className="py-4 px-5 font-semibold text-slate-700 whitespace-nowrap">
                            {s.departmentId.department}
                          </td>

                          {/* Completion Date */}
                          <td className="py-4 px-5 text-slate-600 font-medium whitespace-nowrap">
                            <button
                              onClick={(e) => handleOpenGuide(e, s._id)}
                              className="bg-emerald-600 text-white cursor-pointer  text-sm px-3 py-2 rounded-full flex justify-center items-center gap-2"
                            >
                              <FileSpreadsheet className="w-4 h-4" />
                              Guide & Forms
                            </button>
                          </td>
                        </motion.tr>
                      ),
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-12 text-center text-slate-400"
                      >
                        <p className="text-sm font-semibold">
                          No municipal services match your search.
                        </p>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
        <AnimatePresence>
          {selectedService && (
            <div className="inset-0 bg-slate-950/40 flex items-center justify-center fixed z-80 px-2 ">
              <GuideModal
                service={selectedService}
                closeModal={handleCloseModal}
              />
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
