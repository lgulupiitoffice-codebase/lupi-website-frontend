import { updateBarangay, type Barangay } from "@/axios/barangay/barangay-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  BuildingIcon,
  CircleDollarSign,
  Clock,
  FileText,
  FolderBookmark,
  Globe,
  House,
  Info,
  Mail,
  Phone,
  Plus,
  Road,
  Trash2,
  UploadCloud,
  User,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa6";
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
  const [address, setAddress] = useState(barangay.address || "");
  const [population, setPopulation] = useState(barangay.population || 0);
  const [household, setHouseHold] = useState(barangay.household || 0);
  const [areaKm2, setAreaKm2] = useState(barangay.areaKm2 || 0);

  const [phone, setPhone] = useState(barangay.phone || "");
  const [email, setEmail] = useState(barangay.email || "");
  const [captain, setCaptain] = useState(barangay.captain || "");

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
  const [official, setOfficial] = useState<string[]>(barangay.officials ?? []);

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
      formData.append("officeHours", officeHour);
      formData.append("population", population.toString());
      formData.append("household", household.toString());
      formData.append("areaKm2", areaKm2.toString());
      formData.append("dataLastUpdated", new Date().toISOString());
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("captain", captain);

      formData.append(
        "officials",
        JSON.stringify(official.filter((official) => official !== "")),
      );

      formData.append(
        "services",
        JSON.stringify(
          services.filter(
            (service) => service.title !== "" || service.serviceDesc !== "",
          ),
        ),
      );

      // Only append image if user selected a NEW image
      if (image) {
        formData.append("image", image);
      }

      const response = await updateBarangay(barangay._id, formData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update event.");
      }

      toast.success(response.message || "Event updated successfully!");
      onBarangayUpdated();

      closeModal();
    } catch (error) {
      console.error("Failed to update event:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to update event.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddService = () => {
    setServices((prev) => [
      ...prev,
      {
        title: "",
        serviceDesc: "",
      },
    ]);
  };
  const handleRemoveService = (index: number) => {
    setServices((prev) => prev.filter((_, i) => i !== index));
  };
  const handleAddOfficial = () => {
    setOfficial((prev) => [...prev, ""]);
  };
  const handleRemoveOfficial = (index: number) => {
    setOfficial((prev) => prev.filter((_, i) => i !== index));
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
                Edit Barangay
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit existing barangay by filling in the required details below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            <div className="flex gap-2 w-full">
              {/* Office Hours */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Office Hours
                </label>
                <input
                  defaultValue={barangay.officeHours}
                  onChange={(e) => setOfficeHour(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Office Hours"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Area Km*/}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Road className="w-4 h-4 text-emerald-600" />
                  Area Km2
                </label>
                <input
                  defaultValue={barangay.areaKm2}
                  onChange={(e) => setAreaKm2(Number(e.target.value))}
                  type="number"
                  required
                  placeholder="Enter Area Km2"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  Email
                </label>
                <input
                  defaultValue={barangay.email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Email"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Area Km*/}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  Phone
                </label>
                <input
                  defaultValue={barangay.phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter Phone Number"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Population Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-600" />
                  Population
                </label>
                <input
                  defaultValue={barangay.population}
                  onChange={(e) => setPopulation(Number(e.target.value))}
                  type="number"
                  required
                  placeholder="Enter Population"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <House className="w-4 h-4 text-emerald-600" />
                  Household
                </label>
                <input
                  defaultValue={barangay.household}
                  onChange={(e) => setHouseHold(Number(e.target.value))}
                  type="number"
                  required
                  placeholder="Enter Household"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            {/* Barangay Name Input */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <BuildingIcon className="w-4 h-4 text-emerald-600" />
                  Barangay Name
                </label>
                <input
                  defaultValue={barangay.barangayName}
                  onChange={(e) => setBarangayName(e.target.value)}
                  type="text"
                  required
                  placeholder="Barangay Name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FaUserTie className="w-4 h-4 text-emerald-600" />
                  Barangay Captain
                </label>
                <input
                  defaultValue={barangay.captain}
                  onChange={(e) => setCaptain(e.target.value)}
                  type="text"
                  required
                  placeholder="Barangay Captain"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Address
                </label>
                <textarea
                  defaultValue={barangay.address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  placeholder="Enter Address"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Description Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Description
                </label>
                <textarea
                  defaultValue={barangay.desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={3}
                  placeholder="Describe the barangay..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  History
                </label>
                <textarea
                  defaultValue={barangay.history}
                  onChange={(e) => setHistory(e.target.value)}
                  rows={3}
                  placeholder="History of barangay..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Kagawad Officials
                </label>
                <button
                  type="button"
                  onClick={handleAddOfficial}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Kagawad</span>
                </button>
              </div>
              {/* Location Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {official.map((d, index) => (
                  <div key={index} className="flex items-center gap-2 w-full ">
                    <input
                      defaultValue={d}
                      type="text"
                      onChange={(e) => {
                        setOfficial((prev) =>
                          prev.map((date, i) =>
                            i === index ? e.target.value : date,
                          ),
                        );
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                    />
                    {official.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOfficial(index)}
                        className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer shrink-0"
                        title="Remove Date"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Dynamic Link & Title Fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-600" />
                    Barangay Services
                  </label>
                  <button
                    type="button"
                    onClick={handleAddService}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Service</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {services.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          defaultValue={item.title}
                          placeholder="Service Name (e.g. Barangay Certificate)"
                          onChange={(e) => {
                            setServices((prev) =>
                              prev.map((link, i) =>
                                i === idx
                                  ? { ...link, title: e.target.value }
                                  : link,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {services.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveService(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        defaultValue={item.serviceDesc}
                        placeholder="Service Description"
                        onChange={(e) => {
                          setServices((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, serviceDesc: e.target.value }
                                : link,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                    </div>
                  ))}
                </div>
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
                      ? " Updating Barangay..."
                      : " Update Barangay"}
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
