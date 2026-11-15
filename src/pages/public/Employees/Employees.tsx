import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OfficeCard from "./component/OfficeCard";
import { Bell, Search, X, Users } from "lucide-react";
import { BsBank } from "react-icons/bs";
import {
  fetchFreshEmployees,
  getCachedEmployees,
  isEmployeeCacheStale,
  type Employee,
} from "@/axios/employee/employee-api";
import toast from "react-hot-toast";
import {
  fetchFreshDepartment,
  getCachedDepartment,
  isDepartmentCacheStale,
  type Department,
} from "@/axios/department/departement-api";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [department, setDepartment] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedOffice, setSelectedOffice] = useState("");
  const [filterQuery, setFilterQuery] = useState("");
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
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

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.employeeName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(filterQuery.toLowerCase()),
  );
  if (!loading) {
    console.log("Successfully fetched");
  }

  return (
    <section className="min-h-screen w-screen relative py-20 lg:px-20 px-5 flex flex-col items-center bg-slate-50">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mt-5 lg:mt-10 md:mt-10 bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide mb-3">
        <Bell className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
        <span>Serving with Excellence</span>
      </div>

      <h1 className="font-extrabold lg:text-6xl text-4xl tracking-tight text-slate-900">
        Meet{" "}
        <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
          Our Team
        </span>
      </h1>

      <p className="text-slate-500 tracking-wide mt-5 text-center max-w-2xl">
        Dedicated public servants committed to delivering quality services to
        the people of Lupi.
      </p>

      {/* Grid displaying the original OfficeCard design */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 w-full gap-5 mt-10">
        {department.map((data, index) => (
          <div
            key={index}
            onClick={() => {
              setSelectedOffice(data.department);
              setFilterQuery("");
            }}
            className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
          >
            <OfficeCard title={data.department} />
          </div>
        ))}
      </div>

      {/* Light-Themed Interactive Modal for Showing Department Employees */}
      <AnimatePresence>
        {selectedOffice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOffice("")}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
            >
              {/* Modal Header */}
              <div className="p-6 bg-slate-100/80 border-b border-slate-200 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 text-xl border border-emerald-200">
                    <BsBank className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-slate-800">
                        {selectedOffice}
                      </h2>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedOffice("")}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filter Search */}
              <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={filterQuery}
                    placeholder="Search employee..."
                    onChange={(e) => setFilterQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Employee List */}

              <div className="p-6 overflow-y-auto space-y-3 flex-1 bg-slate-50/30">
                {filteredEmployees && filteredEmployees.length > 0 ? (
                  filteredEmployees
                    .filter(
                      (employee) =>
                        employee.departmentId?.department === selectedOffice,
                    )
                    .map((emp) => (
                      <div
                        key={emp._id}
                        className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          emp.position === "Department Head"
                            ? "border-emerald-300 bg-emerald-50/50 shadow-sm"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            onClick={() => setLightboxImage(emp.imageUrl)}
                            src={emp.imageUrl || undefined}
                            className={`w-12 h-12 rounded-full cursor-pointer flex items-center justify-center font-bold text-xs ${
                              emp.position === "Department Head"
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-100 text-slate-600 border border-slate-200"
                            }`}
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-slate-800 text-sm sm:text-base">
                                {emp.employeeName}
                              </h4>
                              {emp.position === "Department Head" && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                                  Department Head
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 font-medium">
                              {emp.position}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="text-center py-10">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-400 text-xs font-medium">
                      No personnel match your search.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-slate-100/60 border-t border-slate-200 text-center text-xs text-slate-500">
                Official Directory · Municipality of Lupi
              </div>
            </motion.div>
          </div>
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
    </section>
  );
}
