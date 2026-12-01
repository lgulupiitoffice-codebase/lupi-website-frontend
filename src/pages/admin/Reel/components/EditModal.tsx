import { updateReel, type Reel } from "@/axios/reel/reel-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  FileText,
  FolderBookmark,
  Info,
  LocationEdit,
  UploadCloud,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { RiPriceTagLine } from "react-icons/ri";
type EditModalProps = {
  reel: Reel;
  closeModal: () => void;
  onReelUpdated: () => void;
};
type Category =
  | "All"
  | "Events"
  | "Projects"
  | "Updates"
  | "Culture"
  | "Announcements";

export default function EditModal({
  closeModal,
  reel,
  onReelUpdated,
}: EditModalProps) {
  const [title, setTitle] = useState(reel.title || "");
  const [category, setCategory] = useState<Category>(reel.category || "");
  const [description, setDescription] = useState(reel.description || "");
  const [location, setLocation] = useState(reel.location || "");
  const [date, setDate] = useState(
    reel.date ? new Date(reel.date).toISOString().split("T")[0] : "",
  );
  const [video, setVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!video) {
      setVideoPreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(video);
    setVideoPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [video]);
  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("location", location);
      formData.append("date", date);

      formData.append("published", "true");

      // Only append document if user selected a NEW document
      if (video) {
        formData.append("video", video);
      }

      const response = await updateReel(reel._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update reels.");
      }

      toast.success(response.message || "Reels updated successfully!");
      onReelUpdated();

      closeModal();
    } catch (error) {
      console.error("Failed to update reels:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to update reels.",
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
                Edit Video Reels
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit existing reels by filling in the required details below..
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
                  <RiPriceTagLine className="w-4 h-4 text-emerald-600" />
                  Category
                </label>
                <select
                  defaultValue={reel.category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                >
                  <option value="All">All Data</option>
                  <option value="Events">Events</option>
                  <option value="Projects">Projects</option>
                  <option value="Updates">Updates</option>
                  <option value="Culture">Culture</option>
                  <option value="Announcements">Announcements</option>
                </select>
              </div>
              {/* Date Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  Date
                </label>
                <input
                  type="date"
                  defaultValue={
                    reel.date
                      ? new Date(reel.date).toISOString().split("T")[0]
                      : ""
                  }
                  required
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g 8:00-10:00 AM"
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
                  defaultValue={reel.title}
                  onChangeCapture={(e) => setTitle(e.target.value)}
                  type="text"
                  required
                  placeholder="Title"
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <LocationEdit className="w-4 h-4 text-emerald-600" />
                  Location
                </label>
                <input
                  defaultValue={reel.location}
                  onChangeCapture={(e) => setLocation(e.target.value)}
                  type="text"
                  required
                  placeholder="Location"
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
                  defaultValue={reel.description}
                  rows={3}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the reel..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Media Upload Area */}

              {/* Media Upload Area */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-emerald-600" />
                  Upload Video Reels
                </label>

                <div className="relative border-2 border-dashed border-slate-200 hover:border-emerald-400 rounded-2xl p-5 text-center transition-all bg-slate-50/50 hover:bg-emerald-50/30">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;

                      if (!file) return;

                      if (!file.type.startsWith("video/")) {
                        toast.error("Please select a valid video file.");
                        e.target.value = "";
                        return;
                      }
                       const MAX_FILE_SIZE = 50 * 1024 * 1024;

                      if (file.size > MAX_FILE_SIZE) {
                        toast.error("Video size must be below 50MB only.");
                        e.target.value = "";
                        setVideo(null);
                        setVideoPreview(null);
                        return;
                      }

                      setVideo(file);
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
                      Video files only (MP4, WebM, MOV, etc.)
                    </p>
                  </div>
                </div>

                {/* Video Preview */}
                {videoPreview && video && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800">
                          Video Preview
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {video.name}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {(video.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setVideo(null)}
                        className="shrink-0 p-2 rounded-full hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors"
                        aria-label="Remove selected video"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <video
                      key={videoPreview}
                      src={videoPreview}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full max-h-80 rounded-xl bg-black object-contain"
                    >
                      Your browser does not support video playback.
                    </video>
                  </div>
                )}
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full flex justify-center items-center gap-2 bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  <span>
                    {" "}
                    {isSubmitting ? " Updating Reels..." : " Update Reels"}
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
