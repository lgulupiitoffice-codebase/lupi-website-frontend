import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
type DeleteModalProps = {
  setDeleteLegislative: () => void;
  handleConfirmDelete: () => void;
  legislative: string;
  isDeleting: boolean;
};
export default function DeleteModal({
  setDeleteLegislative,
  legislative,
  handleConfirmDelete,
  isDeleting,
}: DeleteModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={setDeleteLegislative}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 z-10 text-center"
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-extrabold text-slate-900">Delete Legislative?</h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          Are you sure you want to delete{" "}
          <strong className="text-slate-800">"{legislative}"</strong>? This action
          cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={setDeleteLegislative}
            className="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmDelete}
            disabled={isDeleting}
            className="w-full py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-rose-600/20 transition-all cursor-pointer"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
