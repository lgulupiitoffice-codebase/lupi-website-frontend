import { createEvent } from "@/axios/events/event-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  FileText,
  Info,
  MapPin,
  Pin,
  X,
} from "lucide-react";
import {  useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
type AddModalProps = {
  closeModal: () => void;
  onProjectCreated: () => void;
};
export default function AddModal({
  closeModal,
  onProjectCreated,
}: AddModalProps) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [desc, setDesc] = useState("");
  const [pinnedNote, setPinnedNote] = useState("");
  const [contentInfo, setContentInfo] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dateList, setDateList] = useState([""]);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("time", time);
      formData.append("location", location);
      formData.append("desc", desc);
      formData.append("pinnedNote", pinnedNote);

      formData.append(
        "content",
        JSON.stringify({
          info: contentInfo,
        }),
      );

      formData.append(
        "date",
        JSON.stringify(dateList.filter((date) => date !== "")),
      );

      formData.append("published", "true");

      const response = await createEvent(formData);

      toast.success("Event created");
      console.log(response);
      onProjectCreated();
      closeModal();
    } catch (error) {
      toast.error("Failed to create event:" + error);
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
                Add Project
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Add a new project by filling in the required details below..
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
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter event title"
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Time
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g 8:00-10:00 AM"
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            {/* Dynamic Dates Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Location
                </label>
                <input
                  type="text"
                  required
                  placeholder="Event venue or online link"
                  onChange={(e) => setLocation(e.target.value)}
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
                  rows={3}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe your event..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Pinned Note Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Pin className="w-4 h-4 text-amber-600" />
                  Pinned Note
                </label>
                <input
                  type="text"
                  onChange={(e) => setPinnedNote(e.target.value)}
                  placeholder="Important note highlighted at the top"
                  className="w-full px-4 py-3 rounded-xl bg-amber-50/60 border border-amber-200 text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Content Info Section */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Additional Content Info
                </label>
                <textarea
                  rows={2}
                  required
                  onChange={(e) => setContentInfo(e.target.value)}
                  placeholder="Additional extended context..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 cursor-pointer disabled:cursor-not-allowed text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  {isSubmitting ? " Adding Project" : " Add Project"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
