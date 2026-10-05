import { updateBarangay, type Barangay } from "@/axios/barangay/barangay-api";
import {  updateProject, type Projects } from "@/axios/project/project-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  BuildingIcon,
  CircleCheckBig,
  CircleDollarSign,
  Clock,
  FileText,
  FolderBookmark,
  Info,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
type EditModalProps = {
  barangay: Barangay;
  closeModal: () => void;
  onBarangayUpdated: () => void;
};
export default function EditModal({
  closeModal,
  barangay,
  onBarangayUpdated,
}: EditModalProps) {
  const [barangayName, setBarangayName] = useState(barangay.barangayName || "");
  const [desc, setDesc] = useState(barangay.desc || "");
  const [history, setHistory] = useState(barangay.history || "");
  const [officeHour, setOfficeHour] = useState(barangay.officeHours || "");
  const [ address, setAddress] = useState(barangay.address || "");
  const [population, setPopulation] = useState(barangay.population || 0);
  const [household, setHouseHold] = useState(barangay.household || 0);
  const [areaKm2, setAreaKm2] = useState(barangay.areaKm2 || 0);
  const [dataLastUpdated, setDataLastUpdated] = useState(barangay.dataLastUpdated || "");

  const [services, setServices] = useState(
    barangay.services?.length
      ? barangay.services
      : [
          {
            title: "",
            serviceDesc: "",
          },
        ],
  );
const [official, setOfficial] = useState<string[]>(
  barangay.officials ?? [],
);



  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

 // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("barangayName", barangayName);
      formData.append("history", history);
      formData.append("address", address);
      formData.append("desc", desc);
      formData.append("officeHour", officeHour);

     

      formData.append(
        "date",
        JSON.stringify(dateList.filter((date) => date !== "")),
      );

      formData.append(
        "contact",
        JSON.stringify(
          contacts.filter(
            (contact) => contact.person !== "" || contact.number !== "",
          ),
        ),
      );

      formData.append(
        "links",
        JSON.stringify(
          links.filter((link) => link.title !== "" || link.link !== ""),
        ),
      );

      formData.append("published", "true");

      // Only append image if user selected a NEW image
      if (image) {
        formData.append("image", image);
      }

      const response = await updateEvent(event._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update event.");
      }

      toast.success(response.message || "Event updated successfully!");
      onEventUpdated();

      closeEventModal();
    } catch (error) {
      console.error("Failed to update event:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to update event.",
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
                Edit Project
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit existing project by filling in the required details below..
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
                  Category
                </label>
                <input
                  type="text"
                  defaultValue={project.category}
                  required
                  placeholder="Enter Category"
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Completion Date
                </label>
                <input
                  type="date"
                  defaultValue={
                    project.completionDate
                      ? new Date(project.completionDate)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  required
                  onChange={(e) => setCompletionDate(e.target.value)}
                  placeholder="e.g 8:00-10:00 AM"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CircleDollarSign className="w-4 h-4 text-emerald-600" />
                  Project Cost
                </label>
                <input
                  defaultValue={project.cost}
                  type="number"
                  required
                  placeholder="Enter Project Cost"
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CircleCheckBig className="w-4 h-4 text-emerald-600" />
                  Project Status
                </label>

                <select
                  defaultValue={project.status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="On-going">On-going</option>
                  <option value="Planning">Planning</option>
                </select>
              </div>
            </div>
            {/* Dynamic Dates Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FolderBookmark className="w-4 h-4 text-emerald-600" />
                  Project Name
                </label>
                <input
                  defaultValue={project.projectName}
                  type="text"
                  required
                  placeholder="Project Name"
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <BuildingIcon className="w-4 h-4 text-emerald-600" />
                  Contractor
                </label>
                <input
                  defaultValue={project.contractor}
                  type="text"
                  required
                  placeholder="Contractor Name"
                  onChange={(e) => setContractor(e.target.value)}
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
                  defaultValue={project.description}
                  rows={3}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your project..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 cursor-pointer disabled:cursor-not-allowed text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  {isSubmitting ? " Updating Project" : " Update Project"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
