import { updateJob, type Jobs } from "@/axios/jobs/job-api";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenCheck,
  Building,
  Building2Icon,
  CheckCheck,
  CircleCheckBig,
  CircleDollarSign,
  Clock,
  Contact,
  GraduationCap,
  Info,
  Mail,
  PencilRuler,
  Phone,
  User,
  UserCheck,
  UserStar,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
type EditModalProps = {
  job: Jobs;
  closeModal: () => void;
  onJobUpdated: () => void;
};
export default function EditModal({
  closeModal,
  job,
  onJobUpdated,
}: EditModalProps) {
  const [jobPosition, setJobPosition] = useState(job.jobPosition || "");
  const [grade, setGrade] = useState(job.grade || "");
  const [untilDate, setUntilDate] = useState(
    job.untilDate ? new Date(job.untilDate).toISOString().split("T")[0] : "",
  );

  const [department, setDepartment] = useState(job.department || "");
  const [monthlySalary, setMonthlySalary] = useState(job.monthlySalary || 0);
  const [platillaItem, setPlatillaItem] = useState(job.platillaItem);
  const [slots, setSlots] = useState(job.slots || 0);
  const [education, setEducation] = useState(job.education || "");
  const [training, setTraining] = useState(job.training || "");
  const [experience, setExperience] = useState(job.experience || "");
  const [eligibility, setEligibility] = useState(job.eligibility || "");
  const [competency, setCompetency] = useState(job.competency || "");
  const [placeAssignment, setPlaceAssignment] = useState(
    job.placeAssignment || "",
  );
  const [contactPerson, setContactPerson] = useState(job.contactPerson || "");
  const [contactNumber, setContactNumber] = useState(job.contactNumber || "");
  const [email, setEmail] = useState(job.email || "");

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const response = await updateJob(job._id, {
        jobPosition,
        grade,
        department,
        untilDate: new Date(untilDate),
        monthlySalary,
        platillaItem,
        slots,
        education,
        training,
        experience,
        eligibility,
        competency,
        placeAssignment,
        contactPerson,
        contactNumber,
        email,
      });
      toast.success("Job updated");
      console.log(response);
      onJobUpdated();
      closeModal();
    } catch (error) {
      toast.error("Failed to update job:" + error);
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
                Edit Job Vacancy
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Edit a job vacancy by filling in the required details below..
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
                  <BookOpenCheck className="w-4 h-4 text-emerald-600" />
                  Salary Grade
                </label>
                <input
                  defaultValue={job.grade}
                  type="text"
                  required
                  placeholder="Enter Salary Grade"
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Deadline of Submission
                </label>
                <input
                  type="date"
                  required
                  defaultValue={job.untilDate ? new Date(job.untilDate).toISOString().split("T")[0] : ""}
                  placeholder="Enter deadline of submission"
                  onChange={(e) => setUntilDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CircleDollarSign className="w-4 h-4 text-emerald-600" />
                  Monthly Salary
                </label>
                <input
                  type="number"
                  required
                  placeholder="Enter Monthly Salary"
                  defaultValue={job.monthlySalary}
                  onChange={(e) => setMonthlySalary(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CircleCheckBig className="w-4 h-4 text-emerald-600" />
                  Plantilla Item No.
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.platillaItem}
                  placeholder="Enter Plantilla Item No."
                  onChange={(e) => setPlatillaItem(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-600" />
                  Department
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.department}
                  placeholder="Enter Job Position"
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Building2Icon className="w-4 h-4 text-emerald-600" />
                  Place of Assignment
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.placeAssignment}
                  placeholder="Enter Place of Assignment"
                  onChange={(e) => setPlaceAssignment(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Contact className="w-4 h-4 text-emerald-600" />
                  Contact Person
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.contactPerson}
                  placeholder="Enter Contact Person"
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  Contact Number
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.contactNumber}
                  placeholder="Enter Contact Number"
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Title Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Job Position
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.jobPosition}
                  placeholder="Enter Job Position"
                  onChange={(e) => setJobPosition(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Time Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  Available Slots
                </label>
                <input
                  type="number"
                  required
                  defaultValue={job.slots}
                  placeholder="Enter  Slots"
                  onChange={(e) => setSlots(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Dynamic Dates Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  Email
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.email}
                  placeholder="Enter Email"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-600" />
                  Education Requirement
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.education}
                  placeholder="Enter Education Requirement"
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <PencilRuler className="w-4 h-4 text-emerald-600" />
                  Training
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.training}
                  placeholder="Enter Training"
                  onChange={(e) => setTraining(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  Eligibility
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.eligibility}
                  placeholder="Enter Eligibility"
                  onChange={(e) => setEligibility(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <UserStar className="w-4 h-4 text-emerald-600" />
                  Competency
                </label>
                <input
                  type="text"
                  required
                  defaultValue={job.competency}
                  placeholder="Enter Competency"
                  onChange={(e) => setCompetency(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Description Input */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Experience Requirement
                </label>
                <textarea
                  rows={3}
                  defaultValue={job.experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="Describe your experience..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm resize-none"
                />
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  {isSubmitting ? " Updating Job" : " Update Job"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
