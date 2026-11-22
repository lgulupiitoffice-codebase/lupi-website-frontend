import { updateEvent, type Event } from "@/axios/events/event-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  FileText,
  Globe,
  Info,
  MapPin,
  Phone,
  Pin,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
type EditModalProps = {
  event: Event;
  closeEventModal: () => void;
  onEventUpdated: () => void;
};
export default function AddModal({
  closeEventModal,
  event,
  onEventUpdated,
}: EditModalProps) {
  const [title, setTitle] = useState(event.title || "");
  const [time, setTime] = useState(event.time || "");
  const [location, setLocation] = useState(event.location || "");
  const [desc, setDesc] = useState(event.desc || "");
  const [pinnedNote, setPinnedNote] = useState(event.pinnedNote || "");
  const [contentInfo, setContentInfo] = useState(event.content?.info || "");

  const [contacts, setContacts] = useState(
    event.contact?.length
      ? event.contact
      : [
          {
            person: "",
            number: "",
          },
        ],
  );

  const [links, setLinks] = useState(
    event.links?.length
      ? event.links
      : [
          {
            title: "",
            link: "",
          },
        ],
  );

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dateList, setDateList] = useState(
    event.date?.map((date) => {
      return new Date(date).toISOString().split("T")[0];
    }) || [""],
  );

  const handleAddContact = () => {
    setContacts((prev) => [
      ...prev,
      {
        person: "",
        number: "",
      },
    ]);
  };
  const handleRemoveContact = (index: number) => {
    setContacts((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddLink = () => {
    setLinks((prev) => [
      ...prev,
      {
        title: "",
        link: "",
      },
    ]);
  };

  const handleRemoveLink = (index: number) => {
    setLinks((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddDate = () => {
    setDateList((prev) => [...prev, ""]);
  };
  const handleRemoveDate = (index: number) => {
    setDateList((prev) => prev.filter((_, i) => i !== index));
  };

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
              onClick={closeEventModal}
              className="h-8 w-8 rounded-full hover:text-red-600 hover::scale-2 transition duration-300  cursor-pointer absolute flex justify-center items-center top-2 right-2"
            >
              <X className="w-5 h-5 text-slate-200" />
            </button>
            <div className="flex items-center justify-start gap-2 ">
              <span>
                <FaRegCalendarAlt className="text-2xl text-slate-300" />
              </span>
              <h1 className="poppins-medium text-xl text-slate-200">
                Update Event
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Update existing event by filling in the required details below..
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
                  Title
                </label>
                <input
                  type="text"
                  defaultValue={event.title}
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
                  defaultValue={event.time}
                  placeholder="e.g 8:00-10:00 AM"
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            {/* Dynamic Dates Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  Event Dates
                </label>
                <button
                  type="button"
                  onClick={handleAddDate}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Date</span>
                </button>
              </div>
              {/* Location Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {dateList.map((d, index) => (
                  <div key={index} className="flex items-center gap-2 w-full ">
                    <input
                      defaultValue={d}
                      type="date"
                      onChange={(e) => {
                        setDateList((prev) =>
                          prev.map((date, i) =>
                            i === index ? e.target.value : date,
                          ),
                        );
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                    />
                    {dateList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveDate(index)}
                        className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer shrink-0"
                        title="Remove Date"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Location
                </label>
                <input
                  type="text"
                  defaultValue={event.location}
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
                  rows={2}
                  defaultValue={event.desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Additional extended context..."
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
                  defaultValue={event.pinnedNote}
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
                  onChange={(e) => setContentInfo(e.target.value)}
                  placeholder="Additional extended context..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>
              {/* Contact fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    Contact Info
                  </label>
                  <button
                    type="button"
                    onClick={handleAddContact}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Contact</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {contacts.map((contact, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          defaultValue={contact.person}
                          onChange={(e) => {
                            setContacts((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? { ...item, person: e.target.value }
                                  : item,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {links.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveContact(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                     <input
                        type="tel"
                        placeholder="09XX-XXX-XXXX"
                        value={contact.number}
                        maxLength={13}
                        onChange={(e) => {
                          // Remove all non-numeric characters
                          let value = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 11);

                          // Format: 09XX-XXX-XXXX
                          if (value.length > 4) {
                            value = `${value.slice(0, 4)}-${value.slice(4)}`;
                          }

                          if (value.length > 8) {
                            value = `${value.slice(0, 8)}-${value.slice(8)}`;
                          }

                          setContacts((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, number: value } : item,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                    </div>
                  ))}
                </div>
              </div>
              {/* Dynamic Link & Title Fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-600" />
                    Related Links
                  </label>
                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Link</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {links.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          defaultValue={item.title}
                          placeholder="Link Title (e.g. Documentation)"
                          onChange={(e) => {
                            setLinks((prev) =>
                              prev.map((link, i) =>
                                i === idx
                                  ? { ...link, title: e.target.value }
                                  : link,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {links.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveLink(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="url"
                        defaultValue={item.link}
                        placeholder="https://example.com"
                        onChange={(e) => {
                          setLinks((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, link: e.target.value }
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
                  className="py-3 w-full flex items-center justify-center gap-2 bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  <span>
                    {" "}
                    {isSubmitting ? " Updating Event..." : " Update Event"}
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
