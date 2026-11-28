import { updateContact, type Contact } from "@/axios/contact/contact-api";

import { AnimatePresence, motion } from "framer-motion";
import { Building, Inbox, Phone, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
type EditModalProps = {
  con: Contact;
  closeModal: () => void;
  onContactUpdated: () => void;
};
export default function EditModal({
  closeModal,
  con,
  onContactUpdated,
}: EditModalProps) {
  const [departmentName, setDepartmentName] = useState(
    con.departmentName || "",
  );
  const [phone, setPhone] = useState(con.phone || "");
  const [email, setEmail] = useState(con.email || "");

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const response = await updateContact(con._id, {
        departmentName,
        phone,
        email,
      });
      toast.success("Contact updated");
      console.log(response);
      onContactUpdated();
      closeModal();
    } catch (error) {
      toast.error("Failed to update contact:" + error);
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
                Edit Department Contact
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit department contact by filling in the required details below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            {/* Title Input */}
            <div className="space-y-2 w-full">
              <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Building className="w-4 h-4 text-emerald-600" />
                Department Name
              </label>
              <input
                defaultValue={con.departmentName}
                type="text"
                required
                placeholder="Enter Department Name"
                onChange={(e) => setDepartmentName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
              />
            </div>
            {/* Phone Input */}
            <div className="space-y-2 w-full">
              <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600" />
                Phone
              </label>
              <input
                defaultValue={con.phone}
                type="text"
                required
                placeholder="Enter Phone"
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
              />
            </div>
            <div className="space-y-2 w-full">
              <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Inbox className="w-4 h-4 text-emerald-600" />
                Email
              </label>
              <input
                defaultValue={con.email}
                type="email"
                required
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
              />
            </div>

            {/* Dynamic Dates Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  {isSubmitting ? " Updating Contact" : " Update Contact"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
