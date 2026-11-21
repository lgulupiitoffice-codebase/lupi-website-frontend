import  { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X } from "lucide-react";

type LogoutConfirmationModalProps = {
  close: () => void;
  onLogout?: () => void;
  isLoading?: boolean;
};

export default function LogoutConfirmationModal({
  close,
  onLogout,
  isLoading = false,
}: LogoutConfirmationModalProps) {
  // Handle Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) {
        close();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [close, isLoading]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isLoading ? undefined : close}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Card Shell */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm bg-white rounded-3xl shadow-xl border border-slate-200 p-6 z-10 space-y-6 text-center"
        >
          {/* Close Button */}
          <button
            onClick={close}
            disabled={isLoading}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50 cursor-pointer"
            title="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header & Icon */}
          <div className="flex flex-col items-center space-y-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100/60 shadow-sm">
              <LogOut className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                Log Out of Your Account?
              </h2>
              <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-60 mx-auto">
                Are you sure you want to end your current session? You will need to log back in.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={close}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onLogout}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl disabled:cursor-not-allowed bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500/30 disabled:opacity-50 inline-flex items-center justify-center gap-2"
            >
              {isLoading && (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              )}
              <span>Log Out</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}