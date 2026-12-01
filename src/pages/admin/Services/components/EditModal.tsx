import {
  fetchFreshDepartment,
  getCachedDepartment,
  isDepartmentCacheStale,
  type Department,
} from "@/axios/department/departement-api";
import { updateService, type Services } from "@/axios/services/service-api";
import { AnimatePresence, motion } from "framer-motion";
import { Building,  FileText, Globe,  Plus, TagIcon, TagPlusIcon, ToolCaseIcon, Trash2, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegCalendarAlt } from "react-icons/fa";
import { GiChecklist } from "react-icons/gi";
import { RiGuideFill } from "react-icons/ri";
type EditModalProps = {
  closeModal: () => void;
  onServiceUpdated: () => void;
  service: Services;
};
interface DownloadableFormInput {
  title: string;
  file: File | null;
  documentUrl?: string | null;
  documentPublicId?: string | null;
}
export default function EditModal({
  service,
  closeModal,
  onServiceUpdated,
}: EditModalProps) {
  const [department, setDepartment] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [serviceName, setServiceName] = useState(service.serviceName || "");
  const [departmentId, setDepartmentId] = useState("");
  const [classification, setClassification] = useState(
    service.classification || "",
  );
  const [transaction, setTransaction] = useState(service.transaction || "");
  const [target, setTarget] = useState(service.target || "");

  const [requirements, setRequirements] = useState([
    {
      requirement: "",
      whereToSecure: "",
    },
  ]);

  const [clientSteps, setClientSteps] = useState([
    {
      step: "",
      agencyAction: "",
      fees: 0,
      processingTime: "",
      personResponsible: "",
    },
  ]);
  const [downloadableForms, setDownloadableForms] = useState<
    DownloadableFormInput[]
  >([]);

  const [removedDocumentPublicIds, setRemovedDocumentPublicIds] = useState<
    string[]
  >([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch of Department Data with Cache
  useEffect(() => {
    let isMounted = true;

    const loadDepartment = async () => {
      try {
        /*
         * =====================================================
         * 1. READ CACHE FIRST
         * =====================================================
         */

        const cachedDepartment = getCachedDepartment();

        if (cachedDepartment && isMounted) {
          // Show cached events immediately
          setDepartment(cachedDepartment);

          // No loading spinner when cache exists
          setLoading(false);
        } else if (isMounted) {
          // No cache → show initial loading state
          setLoading(true);
        }

        /*
         * =====================================================
         * 2. DETERMINE IF REVALIDATION IS NEEDED
         * =====================================================
         */

        const shouldRevalidate = !cachedDepartment || isDepartmentCacheStale();

        if (!shouldRevalidate) {
          setLoading(false);
          return;
        }

        /*
         * =====================================================
         * 3. REVALIDATE FROM BACKEND
         * =====================================================
         */

        const response = await fetchFreshDepartment();

        if (!isMounted) return;

        /*
         * Only update UI if fresh data is different.
         *
         * This avoids unnecessary React re-renders.
         */
        setDepartment((currentDepartment) => {
          const currentData = JSON.stringify(currentDepartment);
          const freshData = JSON.stringify(response.data);

          if (currentData === freshData) {
            return currentDepartment;
          }

          return response.data;
        });
      } catch (error) {
        console.error("Failed to load departments data:", error);

        /*
         * If cache exists, keep showing it.
         * Only show an error when there is no cached data.
         */
        if (!getCachedDepartment && isMounted) {
          toast.error("Failed to load news.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDepartment();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!service) return;

    setServiceName(service.serviceName ?? "");

    setDepartmentId(
      typeof service.departmentId === "string"
        ? service.departmentId
        : (service.departmentId?._id ?? ""),
    );

    setClassification(service.classification ?? "");
    setTransaction(service.transaction ?? "");
    setTarget(service.target ?? "");

    setRequirements(
      service.requirements?.length
        ? service.requirements.map((item) => ({
            requirement: item.requirement ?? "",
            whereToSecure: item.whereToSecure ?? "",
          }))
        : [{ requirement: "", whereToSecure: "" }],
    );

    setClientSteps(
      service.clientSteps?.length
        ? service.clientSteps.map((item) => ({
            step: item.step ?? "",
            agencyAction: item.agencyAction ?? "",
            fees: item.fees ?? 0,
            processingTime: item.processingTime ?? "",
            personResponsible: item.personResponsible ?? "",
          }))
        : [
            {
              step: "",
              agencyAction: "",
              fees: 0,
              processingTime: "",
              personResponsible: "",
            },
          ],
    );

    setDownloadableForms(
      (service.downloadableForms ?? []).map((form) => ({
        title: form.title,
        file: null,
        documentUrl: form.documentUrl,
        documentPublicId: form.documentPublicId,
      })),
    );
  }, [service]);
  const addDownloadableForm = () => {
    setDownloadableForms((prev) => [
      ...prev,
      {
        title: "",
        file: null,
      },
    ]);
  };

  const removeDownloadableForm = (index: number) => {
    const form = downloadableForms[index];

    // If existing PDF, mark it for deletion
    if (form.documentPublicId) {
      setRemovedDocumentPublicIds((prev) => [...prev, form.documentPublicId!]);
    }

    setDownloadableForms((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddRequirement = () => {
    setRequirements((prev) => [
      ...prev,
      {
        requirement: "",
        whereToSecure: "",
      },
    ]);
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddClientSteps = () => {
    setClientSteps((prev) => [
      ...prev,
      {
        step: "",
        agencyAction: "",
        fees: 0,
        processingTime: "",
        personResponsible: "",
      },
    ]);
  };
  const handleRemoveClienSteps = (index: number) => {
    setClientSteps((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("serviceName", serviceName.trim());
      formData.append("departmentId", departmentId);
      formData.append("classification", classification.trim());
      formData.append("transaction", transaction.trim());
      formData.append("target", target.trim());

      formData.append(
        "requirements",
        JSON.stringify(
          requirements.filter(
            (r) => r.requirement.trim() || r.whereToSecure.trim(),
          ),
        ),
      );

      formData.append(
        "clientSteps",
        JSON.stringify(
          clientSteps.filter(
            (c) =>
              c.step.trim() ||
              c.agencyAction.trim() ||
              c.fees !== 0 ||
              c.processingTime.trim() ||
              c.personResponsible.trim(),
          ),
        ),
      );

      // Existing PDFs marked for removal
      formData.append(
        "removedDocumentPublicIds",
        JSON.stringify(removedDocumentPublicIds),
      );

      // Append only newly selected PDF files
      downloadableForms.forEach((form) => {
        if (form.file) {
          formData.append("documents", form.file);
          formData.append("documentTitles", form.title.trim());
        }
      });

      const response = await updateService(service._id, formData);

      if (response.success) {
        toast.success("Service updated successfully!");

        onServiceUpdated();
        closeModal();
      }
    } catch (error: any) {
      console.error("Update service error:", error);

      toast.error(error.response?.data?.message || "Failed to update service.");
    } finally {
      setIsSubmitting(false);
    }
  };
  if (!loading) {
    console.log("Successfully fetched");
  }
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
                Edit Service
              </h1>
            </div>

            <p className="text-slate-300 text-xs poppins-regular pl-6">
              Update existing service by filling in the required details below..
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full h-full mt-5 flex flex-col gap-2 py-3 px-8"
          >
            <div className="flex gap-2 w-full">
              {/* Service Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <ToolCaseIcon className="w-4 h-4 text-emerald-600" />
                  Service Name
                </label>
                <input
                  defaultValue={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter service name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Office Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-600" />
                  Department
                </label>
                <select
                  name=""
                  onChange={(e) => setDepartmentId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                  id=""
                >
                  <option value="">Select Department</option>
                  {department.map((dep) => (
                    <option key={dep._id} value={dep._id}>
                      {dep.department}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2 w-full">
              {/* Classification Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <TagIcon className="w-4 h-4 text-emerald-600" />
                  Classification
                </label>
                <input
                  defaultValue={classification}
                  onChange={(e) => setClassification(e.target.value)}
                  type="text"
                  required
                  placeholder="Classification..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
              {/* Transaction Input */}
              <div className="space-y-2 w-full">
                <label className="text-xs poppins-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <TagPlusIcon className="w-4 h-4 text-emerald-600" />
                  Type of Transaction
                </label>
                <input
                  defaultValue={transaction}
                  onChange={(e) => setTransaction(e.target.value)}
                  type="text"
                  required
                  placeholder=" Type of Transaction..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>
            </div>
            {/* Target Section */}
            <div className="space-y-2 md:col-span-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Who May Avail
                </label>
                <input
                  defaultValue={target}
                  onChange={(e) => setTarget(e.target.value)}
                  type="text"
                  required
                  placeholder="Enter target"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium text-sm"
                />
              </div>

              {/* Dynamic Link & Title Fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <GiChecklist className="w-4 h-4 text-emerald-600" />
                    Checklist of Requirement
                  </label>
                  <button
                    type="button"
                    onClick={handleAddRequirement}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Requirements</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {requirements.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          defaultValue={item.requirement}
                          type="text"
                          placeholder="Enter Requirements"
                          onChange={(e) => {
                            setRequirements((prev) =>
                              prev.map((link, i) =>
                                i === idx
                                  ? { ...link, requirement: e.target.value }
                                  : link,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {requirements.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveRequirement(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        defaultValue={item.whereToSecure}
                        type="text"
                        placeholder="Enter where to secure"
                        onChange={(e) => {
                          setRequirements((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, whereToSecure: e.target.value }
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
              {/* Dynamic Steps */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <RiGuideFill className="w-4 h-4 text-emerald-600" />
                    Client Steps
                  </label>
                  <button
                    type="button"
                    onClick={handleAddClientSteps}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Step</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {clientSteps.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          defaultValue={item.step}
                          type="text"
                          placeholder="Enter Step"
                          onChange={(e) => {
                            setClientSteps((prev) =>
                              prev.map((link, i) =>
                                i === idx
                                  ? { ...link, step: e.target.value }
                                  : link,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {requirements.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveClienSteps(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Steps"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        defaultValue={item.agencyAction}
                        type="text"
                        placeholder="Agency action..."
                        onChange={(e) => {
                          setClientSteps((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, agencyAction: e.target.value }
                                : link,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                      <input
                        defaultValue={item.fees}
                        type="number"
                        placeholder="Enter Fees"
                        onChange={(e) => {
                          setClientSteps((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, fees: Number(e.target.value) }
                                : link,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                      <input
                        defaultValue={item.processingTime}
                        type="text"
                        placeholder="Processing Time"
                        onChange={(e) => {
                          setClientSteps((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, processingTime: e.target.value }
                                : link,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                      <input
                        defaultValue={item.personResponsible}
                        type="text"
                        placeholder="Person Responsible"
                        onChange={(e) => {
                          setClientSteps((prev) =>
                            prev.map((link, i) =>
                              i === idx
                                ? { ...link, personResponsible: e.target.value }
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
              {/* Media Upload Area */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-600" />
                    Upload Downloadable Forms
                  </label>
                  <button
                    type="button"
                    onClick={addDownloadableForm}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Downloadable Forms</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {downloadableForms.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          defaultValue={item.title}
                          readOnly={!!item.documentPublicId}
                          type="text"
                          placeholder="Form's title..."
                          onChange={(e) => {
                            setDownloadableForms((prev) =>
                              prev.map((link, i) =>
                                i === idx
                                  ? { ...link, title: e.target.value }
                                  : link,
                              ),
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {downloadableForms.length > 0 && (
                          <button
                            type="button"
                            onClick={() => removeDownloadableForm(idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                            title="Remove Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      {item.documentUrl && !item.file && (
                        <a
                          href={item.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs hover:bg-emerald-100 transition-colors"
                        >
                          <FileText className="w-4 h-4" />
                          View Existing PDF
                        </a>
                      )}

                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={(e) => {
                          const file = e.target.files?.[0] ?? null;

                          if (file && file.type !== "application/pdf") {
                            toast.error("Only PDF files are allowed.");
                            e.target.value = "";
                            return;
                          }

                          setDownloadableForms((prev) =>
                            prev.map((link, i) =>
                              i === idx ? { ...link, file } : link,
                            ),
                          );
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs"
                      />

                      {item.file && (
                        <p className="text-xs text-emerald-700">
                          Selected: {item.file.name}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="py-3 w-full flex justify-center items-center gap-2 bg-emerald-900 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 text-slate-100 poppins-bold text-sm text-center rounded-2xl mt-2"
                >
                  <span>
                    {" "}
                    {isSubmitting ? " Updating Service..." : " Update Service"}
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
