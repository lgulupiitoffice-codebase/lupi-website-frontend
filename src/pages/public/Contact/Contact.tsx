import { fetchFreshContact, getCachedContact, isContactCacheStale, type Contact } from "@/axios/contact/contact-api";
import { motion } from "framer-motion";
import { Mail, Phone, MessageSquare, Building2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";


  

export default function Contact() {

  const [contact, setContact] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  // Fetch of Contact
  useEffect(() => {
    let isMounted = true;

    const loadContact = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedContact = getCachedContact();

        if (cachedContact && isMounted) {
          // Show cached events immediately
          setContact(cachedContact);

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

        const shouldRevalidate = !cachedContact || isContactCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshContact();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setContact((currentContact) => {
          const currentData = JSON.stringify(currentContact);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentContact;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load contact:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedContact && isMounted) {
          toast.error("Failed to load contact.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadContact();

    return () => {
      isMounted = false;
    };
  }, []);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDepartments = contact.filter(
    (dept) =>
      dept.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.phone.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  console.log(loading);

  return (
    <>
      <section
        id="contact"
        className="relative min-h-screen w-full bg-slate-50 text-slate-800 py-24 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden font-sans"
      >
        {/* Animated Glowing Light Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-emerald-200/50 blur-[130px] pointer-events-none z-0"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute bottom-12 left-10 h-100 w-100 rounded-full bg-teal-200/40 blur-[140px] pointer-events-none z-0"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col items-center">
          {/* ================= SECTION HEADER ================= */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center mt-5 gap-2 rounded-full border border-emerald-200 bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur-md mb-3">
              <MessageSquare className="h-4 w-4 text-emerald-600" />
              <span>Get In Touch</span>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-slate-900">
              Connect With{" "}
              <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Lupi Municipal Hall
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 font-medium">
              We are here to assist you. Send us a message or reach out through
              our official communication channels.
            </p>
          </motion.div>

          {/* ================= MAIN CONTACT CONTENT GRID ================= */}

          {/* ================= DEPARTMENT DIRECTORY TABLE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="w-full  rounded-3xl border border-slate-200 bg-white/90 p-6 sm:p-10 backdrop-blur-xl shadow-2xl shadow-slate-200/60 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500" />

            {/* Table Header & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <Building2 className="h-4 w-4" />
                  <span>Direct Office Lines</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Department Contact Directory
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Reach out directly to specific municipal offices for faster
                  assistance.
                </p>
              </div>

              {/* Search Filter */}
              <div className="relative w-full md:w-72">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search department..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>
            </div>

            {/* Responsive Table Wrapper */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-bold">Department Name</th>
                    <th className="py-4 px-5 font-bold">Contact Number</th>
                    <th className="py-4 px-5 font-bold">Official Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm">
                  {filteredDepartments.length > 0 ? (
                    filteredDepartments.map((dept, index) => (
                      <tr
                        key={index}
                        className="hover:bg-emerald-50/60 transition-colors odd:bg-white even:bg-slate-50/50"
                      >
                        <td className="py-4 px-5 font-semibold text-slate-900">
                          {dept.departmentName}
                        </td>
                        <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                          <a
                            href={`tel:${dept.phone.replace(/[^0-9+]/g, "")}`}
                            className="inline-flex items-center gap-2 hover:text-emerald-700 font-medium transition-colors"
                          >
                            <Phone className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span>{dept.phone}</span>
                          </a>
                        </td>
                        <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                          <a
                            href={`mailto:${dept.email}`}
                            className="inline-flex items-center gap-2 hover:text-teal-700 font-medium transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                            <span>{dept.email}</span>
                          </a>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-8 px-5 text-center text-slate-500"
                      >
                        No department found matching "{searchQuery}".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
