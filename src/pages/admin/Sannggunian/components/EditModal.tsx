import {
  updateLegislative,
  type Legislative,
} from "@/axios/legislative/legislative-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  BuildingIcon,
  CircleCheckBig,
  CircleDollarSign,
  Clock,
  FileText,
  FolderBookmark,
  Info,
  UploadCloud,
  X,
  Trash2,
  ExternalLink,
  TagIcon,
  Calendar,
  User,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { MdNumbers } from "react-icons/md";

type EditModalProps = {
  legislative: Legislative;
  closeModal: () => void;
  onLegislativeUpdated: () => void;
};

export default function EditModal({
  closeModal,
  legislative,
  onLegislativeUpdated,
}: EditModalProps) {
  const [no, setNo] = useState(legislative.no || "");
  const [title, setTitle] = useState(legislative.title || "");
  const [author, setAuthor] = useState(legislative.author || "");
  const [description, setDescription] = useState(legislative.description || "");
  const [type, setType] = useState(legislative.type || "");
  const [category, setCategory] = useState(legislative.category || "");
  const [year, setYear] = useState(legislative.year || "");
  const [dateEnacted, setDateEnacted] = useState(
    legislative.dateEnacted
      ? new Date(legislative.dateEnacted).toISOString().split("T")[0]
      : "",
  );
  const [document, setDocument] = useState<File | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("no", no);
      formData.append("author", author);
      formData.append("description", description);
      formData.append("type", type);
      formData.append("category", category);
      formData.append("year", year);
      formData.append("dateEnacted", dateEnacted);

      formData.append("published", "true");

      // Only append document if user selected a NEW document
      if (document) {
        formData.append("document", document);
      }

      const response = await updateLegislative(legislative._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update legislative.");
      }

      toast.success(response.message || "Legislative updated successfully!");
      onLegislativeUpdated();

      closeModal();
    } catch (error) {
      console.error("Failed to update legislative:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update legislative.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="inset-0 bg-slate-950/40 backdrop-blur-sm z-80 flex justify-center fixed items-center"
      >
        <div className="w-[60vw] max-h-[80vh] overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden bg-slate-50 rounded-2xl shadow-xl relative pb-6">
          <div className="sticky w-full top-0 background-emerald z-80 py-6 px-6">
            <button
              onClick={closeModal}
              className="h-8 w-8 rounded-full hover:text-red-600 hover::scale-2 transition duration-300  cursor-pointer absolute flex justify-center items-center top-2 right-2"
            >
              <X className="w-5 h-5 text-slate-200" />
            </button>
            <div className="flex items-center justify-start gap-2 ">
              <span>
                <FaRegCalendarAlt className="text-2xl text-slate-300" />
              </span>
              <h1 className="poppins-medium text-xl text-slate-200">
                Edit Legislative
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit existing legislative document by filling in the required
              details below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <TagIcon className="w-4 h-4 text-emerald-600" />
                  Category
                </label>
                <input
                  type="text"
                  defaultValue={legislative.category}
                  required
                  placeholder="Enter Category"
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  Enacted Date
                </label>
                <input
                  type="date"
                  defaultValue={
                    legislative.dateEnacted
                      ? new Date(legislative.dateEnacted)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  required
                  onChange={(e) => setDateEnacted(e.target.value)}
                  placeholder="e.g 8:00-10:00 AM"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MdNumbers className="w-4 h-4 text-emerald-600" />
                  Legislative Number
                </label>
                <input
                  defaultValue={legislative.no}
                  type="text"
                  required
                  placeholder="Enter Legislative Number"
                  onChange={(e) => setNo(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CircleCheckBig className="w-4 h-4 text-emerald-600" />
                  Type
                </label>

                <select
                  defaultValue={legislative.type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                >
                  <option value="">Select Type</option>
                  <option value="ordinance">Ordinance</option>
                  <option value="resolution">Resolution</option>
                </select>
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FolderBookmark className="w-4 h-4 text-emerald-600" />
                  Title
                </label>
                <input
                  defaultValue={legislative.title}
                  type="text"
                  required
                  placeholder="Title"
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Author
                </label>
                <input
                  defaultValue={legislative.author}
                  type="text"
                  required
                  placeholder="Author"
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  Year
                </label>
                <input
                  defaultValue={legislative.year}
                  type="text"
                  required
                  placeholder="Year"
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Description Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Description
                </label>
                <textarea
                  defaultValue={legislative.description}
                  rows={3}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your legislative..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              {/* Media Upload & Preview Area */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-emerald-600" />
                  Legislative Document (PDF)
                </label>

                {document ? (
                  /* Case 1: User has selected a NEW document to replace the old one */
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-semibold text-slate-700 truncate">
                          {document.name}
                        </p>
                        <p className="text-[10px] text-emerald-600">
                          New file selected •{" "}
                          {(document.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDocument(null)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                      title="Remove new file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : legislative.documentUrl ? (
                  /* Case 2: Showing the existing uploaded file from the database */
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 bg-slate-50">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-2.5 rounded-xl bg-slate-200 text-slate-700 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-semibold text-slate-700 truncate">
                            Current Document Attached
                          </p>
                          <a
                            href={legislative.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-emerald-600 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            View current PDF{" "}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <label className="text-xs font-medium text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg cursor-pointer transition-colors shrink-0">
                        Replace File
                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            if (!file) return;
                            // Maximum file size: 10MB
                            const MAX_FILE_SIZE = 10 * 1024 * 1024;

                            if (file.size > MAX_FILE_SIZE) {
                              toast.error("PDF size must be below 10MB only.");
                              e.target.value = "";
                              setDocument(null);
                              return;
                            }
                            setDocument(file);
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  /* Case 3: No existing file, and no new file selected yet */
                  <div className="relative border-2 border-dashed border-slate-200 hover:border-emerald-400 rounded-2xl p-6 text-center transition-all cursor-pointer bg-slate-50/50 hover:bg-emerald-50/30">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0] ?? null;
                        if (!file) return;
                        // Maximum file size: 10MB
                        const MAX_FILE_SIZE = 10 * 1024 * 1024;

                        if (file.size > MAX_FILE_SIZE) {
                          toast.error("PDF size must be below 10MB only.");
                          e.target.value = "";
                          setDocument(null);
                          return;
                        }
                        setDocument(file);
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                    />

                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                        <UploadCloud className="w-5 h-5" />
                      </div>
                      <div className="text-xs text-slate-600">
                        <span className="font-semibold text-emerald-700">
                          Click to upload
                        </span>{" "}
                        or drag and drop
                      </div>
                      <p className="text-[10px] text-slate-400">
                        PDF format only
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  {isSubmitting
                    ? " Updating Legislative"
                    : " Update Legislative"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
