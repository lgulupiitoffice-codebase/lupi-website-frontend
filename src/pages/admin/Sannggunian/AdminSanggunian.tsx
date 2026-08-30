import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  Filter,
  Eye,
  Download,
  X,
  Calendar,
  Building2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Pencil,
  FilePlus,
  Save,
  UploadCloud,
  FileCheck,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";

// Types
export interface Official {
  id: number;
  name: string;
  position: string;
  committee: string;
  image: string;
}

export interface DocumentItem {
  id: string;
  number: string;
  title: string;
  category: string;
  dateEnacted: string;
  year: number;
  author: string;
  summary: string;
  pdfUrl: string;
  pdfFile?: File | null;
  type: "ordinance" | "resolution";
}

const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: "ord-2026-001",
    number: "Ordinance No. 2026-001",
    title: "Comprehensive Ecological Waste Management & Plastic Regulation Act",
    category: "Environment",
    dateEnacted: "January 15, 2026",
    year: 2026,
    author: "Hon. Gabriel Mendoza",
    summary:
      "An ordinance regulating single-use plastics and establishing material recovery facilities across all barangays in Lupi.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "ordinance",
  },
  {
    id: "ord-2025-014",
    number: "Ordinance No. 2025-014",
    title: "Municipal Investment & Business Incentive Code of 2025",
    category: "Economic Development",
    dateEnacted: "November 10, 2025",
    year: 2025,
    author: "Hon. Juan Dela Cruz Jr.",
    summary:
      "Providing tax incentives and streamlined licensing processes for new enterprises establishing operations within the municipality.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "ordinance",
  },
  {
    id: "ord-2025-008",
    number: "Ordinance No. 2025-008",
    title: "Youth Development Code & Barangay SK Capacity Enhancement",
    category: "Youth & Sports",
    dateEnacted: "July 22, 2025",
    year: 2025,
    author: "Hon. Elena Agoncillo",
    summary:
      "Institutionalizing annual leadership summits, scholarship grants, and sports development funds for youth organizations.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "ordinance",
  },
  {
    id: "ord-2024-003",
    number: "Ordinance No. 2024-003",
    title: "Traffic Management and Pedestrian Safety Code",
    category: "Infrastructure",
    dateEnacted: "March 11, 2024",
    year: 2024,
    author: "Hon. Roberto Reyes",
    summary:
      "Establishing standard speed zones, helmet compliance measures, and dedicated pedestrian pathways along major municipal arterial roads.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "ordinance",
  },
  {
    id: "res-2026-005",
    number: "Resolution No. 2026-005",
    title:
      "Authorizing the LGU to Enter into MOA for Rural Health Telemedicine Infrastructure",
    category: "Health & Technology",
    dateEnacted: "February 02, 2026",
    year: 2026,
    author: "Hon. Elena Agoncillo",
    summary:
      "Authorizing the Municipal Mayor to sign agreement for the rollout of digital health consultations in remote barangays.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "resolution",
  },
  {
    id: "res-2025-032",
    number: "Resolution No. 2025-032",
    title:
      "Adopting the 2026-2028 Municipal Disaster Risk Reduction and Management Plan",
    category: "Public Safety",
    dateEnacted: "December 05, 2025",
    year: 2025,
    author: "Hon. Roberto Reyes",
    summary:
      "Formal adoption of the comprehensive 3-year DRRM strategy, allocation of emergency reserves, and evacuation route upgrades.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "resolution",
  },
  {
    id: "res-2024-019",
    number: "Resolution No. 2024-019",
    title:
      "Commending Top Taxpayers and Outstanding Agriculture Cooperatives of 2024",
    category: "Commendation",
    dateEnacted: "October 18, 2024",
    year: 2024,
    author: "Hon. Maria Clara Santos",
    summary:
      "Expressing highest appreciation to local stakeholders and farmers cooperatives for exemplary economic performance.",
    pdfUrl:
      "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "resolution",
  },
];

const EMPTY_FORM_DATA = {
  number: "",
  title: "",
  category: "",
  dateEnacted: "",
  year: new Date().getFullYear(),
  author: "",
  summary: "",
  pdfUrl: "",
  pdfFile: null as File | null,
};

export default function AdminSanggunian() {
  const animate = useInOutAnimation();

  // Legislative Documents Dataset State
  const [legislativeDocs, setLegislativeDocs] =
    useState<DocumentItem[]>(INITIAL_DOCUMENTS);

  // Active Tab, Filters, & Pagination State
  const [activeTab, setActiveTab] = useState<"ordinance" | "resolution">(
    "ordinance",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedPdf, setSelectedPdf] = useState<DocumentItem | null>(null);

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"ordinance" | "resolution">(
    "ordinance",
  );
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);
  const [formData, setFormData] = useState(EMPTY_FORM_DATA);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Available Years for Filter
  const availableYears = ["All", "2026", "2025", "2024"];

  // Search & Filter Logic
  const filteredDocs = useMemo(() => {
    return legislativeDocs.filter((doc) => {
      const matchesType = doc.type === activeTab;
      const matchesYear =
        selectedYear === "All" || doc.year.toString() === selectedYear;
      const matchesSearch =
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesType && matchesYear && matchesSearch;
    });
  }, [legislativeDocs, activeTab, selectedYear, searchTerm]);

  // Reset page handler
  const handleTabChange = (type: "ordinance" | "resolution") => {
    setActiveTab(type);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };

  const handleYearChange = (val: string) => {
    setSelectedYear(val);
    setCurrentPage(1);
  };

  // Open Create Modal
  const handleOpenAddModal = (type: "ordinance" | "resolution") => {
    setEditingDoc(null);
    setModalType(type);
    setFormData(EMPTY_FORM_DATA);
    setIsFormModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (doc: DocumentItem) => {
    setEditingDoc(doc);
    setModalType(doc.type);
    setFormData({
      number: doc.number,
      title: doc.title,
      category: doc.category,
      dateEnacted: doc.dateEnacted,
      year: doc.year,
      author: doc.author,
      summary: doc.summary,
      pdfUrl: doc.pdfUrl,
      pdfFile: doc.pdfFile || null,
    });
    setIsFormModalOpen(true);
  };

  // Handle PDF File Upload Input
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const previewUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        pdfFile: file,
        pdfUrl: previewUrl,
      }));
    }
  };

  // Form Submit Handler (Add / Edit)
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingDoc) {
      setLegislativeDocs((prev) =>
        prev.map((item) =>
          item.id === editingDoc.id
            ? {
                ...item,
                ...formData,
                year: Number(formData.year),
              }
            : item,
        ),
      );
    } else {
      const newDoc: DocumentItem = {
        id: `${modalType === "ordinance" ? "ord" : "res"}-${Date.now()}`,
        ...formData,
        year: Number(formData.year),
        type: modalType,
        pdfUrl:
          formData.pdfUrl ||
          "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      };
      setLegislativeDocs((prev) => [newDoc, ...prev]);
      setActiveTab(modalType);
    }

    setIsFormModalOpen(false);
  };

  // Pagination Logic
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage) || 1;
  const paginatedDocs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDocs.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDocs, currentPage, itemsPerPage]);

  return (
    <section
      id="sanggunian"
      className="relative w-full min-h-screen py-20 sm:py-28 px-4 sm:px-8 bg-slate-50 text-slate-800 overflow-hidden flex flex-col items-center"
    >
      <div className="absolute top-0 right-1/4 w-160 h-120 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-140 h-140 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12"
      >
        {/* HEADER SECTION */}
        <motion.div
          variants={animate.itemVariants}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full lg:mt-0 md:mt-0 mt-5 bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-xs">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>Legislative Branch of Lupi</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            Sangguniang Bayan &{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Legislative Portal
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Crafting transparent, inclusive, and progressive legislation to
            steer the Municipality of Lupi toward sustainable growth and
            community empowerment.
          </p>
        </motion.div>

        {/* ACTION BUTTONS & CONTROLS */}
        <motion.div variants={animate.itemVariants} className="space-y-6">
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/40">
            {/* Tab Selector */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100/90 border border-slate-200/80">
              <button
                onClick={() => handleTabChange("ordinance")}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "ordinance"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Municipal Ordinances</span>
              </button>

              <button
                onClick={() => handleTabChange("resolution")}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "resolution"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>SB Resolutions</span>
              </button>
            </div>

            {/* Filter & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-56">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}s...`}
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>

              <div className="relative w-28 sm:w-32">
                <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <select
                  value={selectedYear}
                  onChange={(e) => handleYearChange(e.target.value)}
                  className="w-full pl-9 pr-6 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-all"
                >
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr === "All" ? "All Years" : `Year ${yr}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Add Buttons */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleOpenAddModal("ordinance")}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Ordinance</span>
                </button>

                <button
                  onClick={() => handleOpenAddModal("resolution")}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold shadow-md shadow-teal-700/20 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Resolution</span>
                </button>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {paginatedDocs.length > 0 ? (
                paginatedDocs.map((doc) => (
                  <motion.div
                    key={doc.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-3xl bg-white border border-slate-200/90 shadow-md shadow-slate-200/40 p-6 flex flex-col justify-between hover:border-emerald-300 hover:shadow-xl transition-all group relative"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs pr-8">
                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-extrabold border border-emerald-200/80">
                          {doc.number}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400 text-[11px] font-medium">
                          <Calendar className="w-3 h-3" />
                          {doc.dateEnacted}
                        </span>
                      </div>

                      {/* Edit Button Positioned Top Right */}
                      <button
                        onClick={() => handleOpenEditModal(doc)}
                        className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-emerald-600 text-slate-500 hover:text-white transition-all shadow-xs cursor-pointer"
                        title="Edit Document"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>

                      <div>
                        <h4 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-600 transition-colors leading-snug">
                          {doc.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3">
                          {doc.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          Main Author
                        </span>
                        <span className="text-xs font-semibold text-slate-700">
                          {doc.author}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedPdf(doc)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 text-xs font-bold shadow-md transition-all cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View PDF</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-slate-400 bg-white rounded-3xl border border-slate-200">
                  <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                  <p className="text-sm font-semibold">
                    No legislative documents match your criteria.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* PAGINATION CONTROLS */}
          {filteredDocs.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
              <span className="text-xs text-slate-500 font-medium">
                Showing{" "}
                <span className="font-bold text-slate-800">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>{" "}
                to{" "}
                <span className="font-bold text-slate-800">
                  {Math.min(currentPage * itemsPerPage, filteredDocs.length)}
                </span>{" "}
                of{" "}
                <span className="font-bold text-slate-800">
                  {filteredDocs.length}
                </span>{" "}
                documents
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNum = index + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                          currentPage === pageNum
                            ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* CREATE & EDIT FORM MODAL */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] space-y-6 border border-slate-200"
            >
              <button
                onClick={() => setIsFormModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-700">
                  <FilePlus className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {editingDoc
                      ? `Edit ${modalType === "ordinance" ? "Ordinance" : "Resolution"}`
                      : `Add New ${modalType === "ordinance" ? "Ordinance" : "Resolution"}`}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Complete the details below to update legislative records.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="space-y-4 text-xs font-semibold"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-700">
                      Document Number
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.number}
                      onChange={(e) =>
                        setFormData({ ...formData, number: e.target.value })
                      }
                      placeholder={
                        modalType === "ordinance"
                          ? "Ordinance No. 2026-002"
                          : "Resolution No. 2026-006"
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-slate-700">
                      Category
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      placeholder="e.g. Health, Environment, Infrastructure"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-slate-700">Title</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Document Title"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-700">Author</label>
                    <input
                      required
                      type="text"
                      value={formData.author}
                      onChange={(e) =>
                        setFormData({ ...formData, author: e.target.value })
                      }
                      placeholder="Hon. Full Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-slate-700">
                      Date Enacted
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.dateEnacted}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dateEnacted: e.target.value,
                        })
                      }
                      placeholder="e.g. March 15, 2026"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-slate-700">Year</label>
                    <input
                      required
                      type="number"
                      value={formData.year}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          year: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                    />
                  </div>
                </div>

                {/* PDF File Upload Zone */}
                <div>
                  <label className="block mb-1 text-slate-700">
                    Upload PDF Document
                  </label>
                  <div className="relative border-2 border-dashed border-slate-200 hover:border-emerald-500 rounded-2xl p-4 text-center transition-all bg-slate-50/50 hover:bg-emerald-50/30">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                      {formData.pdfFile ? (
                        <>
                          <FileCheck className="w-8 h-8 text-emerald-600" />
                          <span className="text-xs font-bold text-slate-800">
                            {formData.pdfFile.name}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-semibold">
                            PDF Attached Successfully (Click to replace)
                          </span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-8 h-8 text-slate-400" />
                          <span className="text-xs font-bold text-slate-700">
                            Click or drag PDF file here to upload
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Supports .pdf files up to 25MB
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-slate-700">
                    Summary / Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formData.summary}
                    onChange={(e) =>
                      setFormData({ ...formData, summary: e.target.value })
                    }
                    placeholder="Provide a short synopsis of the document..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none font-medium"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsFormModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-md"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingDoc ? "Save Changes" : "Create Record"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PDF VIEWER MODAL */}
      <AnimatePresence>
        {selectedPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl h-[85vh] rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col border border-slate-200"
            >
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base">
                      {selectedPdf.number}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1">
                      {selectedPdf.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedPdf.pdfUrl}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title="Download Document"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setSelectedPdf(null)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full h-full bg-slate-100">
                <iframe
                  src={`${selectedPdf.pdfUrl}#toolbar=0`}
                  title={selectedPdf.title}
                  className="w-full h-full border-none"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
