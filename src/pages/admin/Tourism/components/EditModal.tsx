import { updateTourism, type Tourism } from "@/axios/tourism/tourism-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  Info,
  Phone,
  Plus,
  Trash2,
  UploadCloud,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaMoneyBill, FaStreetView } from "react-icons/fa6";
import { GiIsland } from "react-icons/gi";
import { MdIntegrationInstructions, MdLabel } from "react-icons/md";
type EditModalProps = {
  tourism: Tourism;
  closeModal: () => void;
  onTourismUpdated: () => void;
};
export default function EditModal({
  closeModal,
  tourism,
  onTourismUpdated,
}: EditModalProps) {
  const [name, setName] = useState(tourism.name || "");
  const [category, setCategory] = useState(tourism.category || "");
  const [tagline, setTagline] = useState(tourism.tagline || "");
  const [description, setDescription] = useState(tourism.description || "");
  const [distance, setDistance] = useState(tourism.distance || "");
  const [travelTime, setTravelTime] = useState(tourism.travelTime || "");
  const [contactPerson, setContactPerson] = useState(
    tourism.contactPerson || "",
  );
  const [phone, setPhone] = useState(tourism.phone || "");

  const [routeInstructions, setRouteInstructions] = useState<string[]>(
    tourism.routeInstructions ?? [],
  );
  const [cost, setCost] = useState(tourism.cost || "");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("category", category);
      formData.append("tagline", tagline);
      formData.append("description", description);
      formData.append("distance", distance);
      formData.append("travelTime", travelTime);
      formData.append("contactPerson", contactPerson);
      formData.append("phone", phone);

      formData.append(
        "routeInstructions",
        JSON.stringify(
          routeInstructions.filter(
            (routeInstructions) => routeInstructions !== "",
          ),
        ),
      );
      formData.append("cost", cost);

      // Only append image if user selected a NEW image
      if (image) {
        formData.append("image", image);
      }

      const response = await updateTourism(tourism._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update spot.");
      }

      toast.success(response.message || "Tourist spot updated successfully!");
      onTourismUpdated();

      closeModal();
    } catch (error) {
      console.error("Failed to update spot:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to update spot.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddRoute = () => {
    setRouteInstructions((prev) => [...prev, ""]);
  };
  const handleRemoveRoute = (index: number) => {
    setRouteInstructions((prev) => prev.filter((_, i) => i !== index));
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
                Edit Tourist Spot
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit existing tourist spot by filling in the required details
              below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            <div className="flex gap-2 w-full">
              {/* Name */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <GiIsland className="w-4 h-4 text-emerald-600" />
                  Name
                </label>
                <input
                  defaultValue={tourism.name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Category*/}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MdLabel className="w-4 h-4 text-emerald-600" />
                  Category
                </label>
                <input
                  defaultValue={tourism.category}
                  onChange={(e) => setCategory(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Category"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FaStreetView className="w-4 h-4 text-emerald-600" />
                  Distance
                </label>
                <input
                  defaultValue={tourism.distance}
                  onChange={(e) => setDistance(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Distance"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Travel Time
                </label>
                <input
                  defaultValue={tourism.travelTime}
                  onChange={(e) => setTravelTime(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Travel Time"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Travel Time */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Contact Person
                </label>
                <input
                  defaultValue={tourism.contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Contact Person"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  Phone
                </label>
                <input
                  defaultValue={tourism.phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Phone"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            {/* Phone */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MdLabel className="w-4 h-4 text-emerald-600" />
                  Tagline
                </label>
                <input
                  defaultValue={tourism.tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Tagline"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FaMoneyBill className="w-4 h-4 text-emerald-600" />
                  Cost
                </label>
                <input
                  defaultValue={tourism.cost}
                  onChange={(e) => setCost(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Cost"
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
                  defaultValue={tourism.description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe the spot..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MdIntegrationInstructions className="w-4 h-4 text-emerald-600" />
                  Route Instructions
                </label>
                <button
                  type="button"
                  onClick={handleAddRoute}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Instructions</span>
                </button>
              </div>
              {/* Location Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {routeInstructions.map((d, index) => (
                  <div key={index} className="flex items-center gap-2 w-full ">
                    <input
                      defaultValue={d}
                      type="text"
                      onChange={(e) => {
                        setRouteInstructions((prev) =>
                          prev.map((date, i) =>
                            i === index ? e.target.value : date,
                          ),
                        );
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                    />
                    {routeInstructions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRoute(index)}
                        className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer shrink-0"
                        title="Remove Date"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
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
                  className="py-3 w-full flex justify-center items-center gap-2 bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  <span>
                    {" "}
                    {isSubmitting
                      ? " Updating Spot..."
                      : " Update Spot"}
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
