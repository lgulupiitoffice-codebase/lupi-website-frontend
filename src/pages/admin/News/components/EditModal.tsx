import { updateNews, type News } from "@/axios/news/news-api";

import { AnimatePresence, motion } from "framer-motion";
import { Building, Calendar, Clock, FolderBookmark, Info, UploadCloud, User, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { RiPriceTagLine } from "react-icons/ri";
type EditModalProps = {
  news: News;
  closeModal: () => void;
  onNewsUpdated: () => void;
};

export default function EditModal({
  news,
  closeModal,
  onNewsUpdated,
}: EditModalProps) {
  const [title, setTitle] = useState(news.title || "");
  const [category, setCategory] = useState(news.category || "");
  const [desc, setDesc] = useState(news.desc || "");
  const [readingTime, setReadingTime] = useState(news.readingTime || "");
  const [author, setAuthor] = useState(news.author || "");
  const [department, setDepartment] = useState(news.department || "");
  const [date, setDate] = useState(
    news.date ? new Date(news.date).toISOString().split("T")[0] : "",
  );
  const [content, setContent] = useState(news.content || "");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("category", category);
      formData.append("desc", desc);
      formData.append("author", author);
      formData.append("content", content);
      formData.append("department", department);
      formData.append("readingTime", readingTime);
      formData.append("date", date);

      // Only append document if user selected a NEW document
      if (image) {
        formData.append("image", image);
      }

      const response = await updateNews(news._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update news.");
      }

      toast.success(response.message || "News updated successfully!");
      onNewsUpdated();

      closeModal();
    } catch (error) {
      console.error("Failed to update news:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to updated news.",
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
                Update News
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Update news by filling in the required details below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            <div className="flex gap-2 w-full">
              {/* Category Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <RiPriceTagLine className="w-4 h-4 text-emerald-600" />
                  Category
                </label>
                <input
                  defaultValue={category}
                  type="text"
                  required
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Enter Category"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Date Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  Date
                </label>
                <input
                  defaultValue={
                    news.date
                      ? new Date(news.date).toISOString().split("T")[0]
                      : ""
                  }
                  type="date"
                  required
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g 8:00-10:00 AM"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Department Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-600" />
                  Department
                </label>
                <input
                  defaultValue={news.department}
                  type="text"
                  required
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Enter Department"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Reading Time
                </label>
                <input
                  defaultValue={news.readingTime}
                  type="text"
                  required
                  onChange={(e) => setReadingTime(e.target.value)}
                  placeholder="e.g 4 mins"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full"></div>
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FolderBookmark className="w-4 h-4 text-emerald-600" />
                  Title
                </label>
                <input
                  defaultValue={news.title}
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
                  defaultValue={news.author}
                  type="text"
                  required
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Enter Author"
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
                  defaultValue={news.desc}
                  rows={3}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe your news..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Content Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Content
                </label>
                <textarea
                  defaultValue={news.content}
                  rows={3}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Enter content..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Cover Image Upload Area */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-emerald-600" />
                  Cover Image
                </label>

                <div className="relative border-2 border-dashed border-slate-200 hover:border-emerald-400 rounded-2xl p-6 text-center transition-all bg-slate-50/50 hover:bg-emerald-50/30">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;

                      if (!file) return;

                      if (!file.type.startsWith("image/")) {
                        toast.error("Please select a valid image.");
                        e.target.value = "";
                        return;
                      }
                      // Maximum file size: 5MB
                      const MAX_FILE_SIZE = 5 * 1024 * 1024;

                      if (file.size > MAX_FILE_SIZE) {
                        toast.error("Image size must be below 5MB only.");
                        e.target.value = "";
                        setImage(null);
                        setImagePreview(null);
                        return;
                      }

                      setImage(file);
                      setImagePreview(URL.createObjectURL(file));
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />

                  <div className="flex flex-col items-center space-y-2">
                    <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                      <UploadCloud className="w-5 h-5" />
                    </div>

                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-emerald-700">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>

                    <p className="text-[10px] text-slate-400">
                      PNG, JPG, WEBP, GIF or SVG
                    </p>
                  </div>
                </div>

                {/* Image Preview */}
                {imagePreview && image && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800">
                          Image Preview
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {image.name}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {(image.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setImage(null);
                          setImagePreview(null);
                        }}
                        className="shrink-0 p-2 rounded-full hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors"
                        aria-label="Remove selected image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <img
                      src={imagePreview}
                      alt="Selected event cover"
                      className="w-full max-h-72 rounded-xl object-contain bg-slate-100"
                    />
                  </div>
                )}
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  <span>
                    {" "}
                    {isSubmitting ? " Updating News..." : " Update News"}
                  </span>
                  {isSubmitting && (
                    <span className="h-6 w-6 rounded-full border-x-4 border-slate-50 animate-spin"></span>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
