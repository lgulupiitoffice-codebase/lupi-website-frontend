import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Search,
} from "lucide-react";
import { useState } from "react";
import SocialCard from "./component/SocialCard";

interface Department {
  name: string;
  contact: string;
  email: string;
}

const departments: Department[] = [
  {
    name: "Office of the Municipal Mayor",
    contact: "(054) 123-4567 / 0917-000-0001",
    email: "lgulupimayorsoffice@gmail.com",
  },
  {
    name: "Office of the Municipal Vice Mayor / SB",
    contact: "(054) 123-4568 / 0917-000-0002",
    email: "sb.lupi@gmail.com",
  },
  {
    name: "Municipal Civil Registrar (MCR)",
    contact: "0917-000-0003",
    email: "mcr.lupi@gmail.com",
  },
  {
    name: "Municipal Treasurer's Office (MTO)",
    contact: "0917-000-0004",
    email: "treasurer.lupi@gmail.com",
  },
  {
    name: "Municipal Assessor's Office",
    contact: "0917-000-0005",
    email: "assessor.lupi@gmail.com",
  },
  {
    name: "Municipal Social Welfare & Development (MSWDO)",
    contact: "0917-000-0006",
    email: "mswdo.lupi@gmail.com",
  },
  {
    name: "Municipal Health Office (MHO / RHU)",
    contact: "0917-000-0007",
    email: "mho.lupi@gmail.com",
  },
  {
    name: "Municipal Engineering Office (MEO)",
    contact: "0917-000-0008",
    email: "engineering.lupi@gmail.com",
  },
  {
    name: "Municipal Disaster Risk Reduction (MDRRMO)",
    contact: "0917-000-0009 (24/7 Hotline)",
    email: "mdrrmo.lupi@gmail.com",
  },
  {
    name: "Business Permits & Licensing Office (BPLO)",
    contact: "0917-000-0010",
    email: "bplo.lupi@gmail.com",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.contact.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
            {/* LEFT: Contact Cards & Info (5 cols) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-5 flex flex-col justify-between space-y-4"
            >
              {/* Phone Card */}
              <SocialCard
                icon={Phone}
                borderColor1="bg-emerald-500"
                borderColor2=" border-emerald-200"
                backgroundColor="bg-emerald-100"
                textColor="text-emerald-700"
                variants={itemVariants}
                title="Contact Number"
                kind="Call Us"
                link="#"
                nameLink="N/A"
                tags="N/A"
              />

              {/* Email Card */}
              <SocialCard
                icon={Mail}
                borderColor1="bg-teal-500"
                borderColor2=" border-teal-200"
                backgroundColor="bg-teal-100"
                textColor="text-teal-700"
                variants={itemVariants}
                title="Official Email"
                kind="Email Us"
                link="mailto:lgulupimayorsoffice@gmail.com"
                nameLink="lgulupimayorsoffice@gmail.com"
                tags="lgulupimayorsoffice@gmail.com"
              />

              {/* Facebook Social Card */}
              <SocialCard
                icon={ExternalLink}
                borderColor1="bg-blue-600"
                borderColor2=" border-blue-200"
                backgroundColor="bg-blue-100"
                textColor="text-blue-600"
                variants={itemVariants}
                title="Facebook Page"
                kind="Social Media"
                link="https://www.facebook.com/profile.php?id=100063643063038"
                nameLink="LGU Municipality of Lupi"
                tags="Follow us for real-time announcements & updates"
              />

              {/* Address & Hours Info Box */}
              <motion.div
                variants={itemVariants}
                className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                  <MapPin className="h-32 w-32" />
                </div>
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Municipal Office</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm">
                    <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Poblacion, Lupi, Camarines Sur, Philippines 4409
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300 text-xs sm:text-sm pt-2 border-t border-slate-800">
                    <Clock className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Monday – Friday: 8:00 AM – 5:00 PM</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT: Animated Interactive Form (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 relative rounded-3xl border border-slate-200 bg-white/90 p-8 sm:p-10 backdrop-blur-xl shadow-2xl shadow-slate-200/60 flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      Send Us a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Fill out the form below and our staff will respond
                      promptly.
                    </p>
                  </div>
                  <Sparkles className="h-5 w-5 text-amber-500 animate-pulse hidden sm:block" />
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center text-center space-y-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 p-6"
                  >
                    <CheckCircle2 className="h-14 w-14 text-emerald-600" />
                    <h4 className="text-xl font-bold text-slate-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                      Thank you for reaching out to LGU Lupi. Your inquiry has
                      been routed to the appropriate department.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Juan Dela Cruz"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. juan@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 09171234567"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Subject *
                        </label>
                        <select
                          required
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs sm:text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        >
                          <option value="">Select Topic...</option>
                          <option value="general">General Inquiry</option>
                          <option value="permits">
                            Business / Mayor's Permit
                          </option>
                          <option value="services">Social Services</option>
                          <option value="feedback">
                            Feedback / Suggestion
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Your Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write your message or inquiry here..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/40 transition-all"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Message</span>
                    </motion.button>
                  </form>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <p className="text-[11px] text-slate-400 font-medium">
                  Your personal details are protected in accordance with the
                  Data Privacy Act of 2012.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ================= DEPARTMENT DIRECTORY TABLE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="w-full mt-12 rounded-3xl border border-slate-200 bg-white/90 p-6 sm:p-10 backdrop-blur-xl shadow-2xl shadow-slate-200/60 relative overflow-hidden"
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
                          {dept.name}
                        </td>
                        <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                          <a
                            href={`tel:${dept.contact.replace(/[^0-9+]/g, "")}`}
                            className="inline-flex items-center gap-2 hover:text-emerald-700 font-medium transition-colors"
                          >
                            <Phone className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span>{dept.contact}</span>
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