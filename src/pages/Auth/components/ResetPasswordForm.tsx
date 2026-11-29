import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Sparkles,
  XCircle,
  KeyRound,
  ArrowLeft,
} from "lucide-react";
import Logo from "../../../assets/lgulogo.png";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import { resetPassword } from "@/axios/auth/reset-password";
import { Link } from "react-router-dom";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Password Strength Criteria Evaluation
  const criteria = [
    { label: "At least 8 characters long", valid: password.length >= 8 },
    { label: "Contains a uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "Contains a number", valid: /[0-9]/.test(password) },
    {
      label: "Contains a special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const passedCount = criteria.filter((c) => c.valid).length;
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  // Strength Meter Color & Label Calculations
  const getStrengthProgress = () => {
    if (password.length === 0)
      return { width: "0%", color: "bg-slate-200", label: "" };
    if (passedCount <= 1)
      return { width: "25%", color: "bg-rose-500", label: "Weak" };
    if (passedCount === 2)
      return { width: "50%", color: "bg-amber-500", label: "Fair" };
    if (passedCount === 3)
      return { width: "75%", color: "bg-teal-500", label: "Good" };
    return { width: "100%", color: "bg-emerald-500", label: "Strong" };
  };

  const strength = getStrengthProgress();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passedCount < 4 || !passwordsMatch) {
      toast.error("Invalid Password!");
      return;
    }
    const email = localStorage.getItem("email");
    if (!email) {
      toast.error("Verified Email is required!");
      return;
    }
    try {
      setIsLoading(true);
      const response = await resetPassword(email, confirmPassword);

      if (!response.success) {
        toast.error("An error occured while resetting your password!");
        return;
      }
      toast.success(
        response.message || "You successfully reset your Password!",
      );
      localStorage.removeItem("email");
      setIsLoading(false);
      setIsSuccess(true);
    } catch (err: unknown) {
      const error = err as AxiosError<{ message?: string }>;
      toast.error(
        error.response?.data.message || "An error occured while submitting!",
      );
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Animated Subtle Background Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl pointer-events-none"
      />

      {/* Main Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-100/80 p-6 sm:p-8 lg:p-10 relative z-10 overflow-hidden"
      >
        {/* Top Header Branding */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-white rounded-xl shadow-md shadow-emerald-600/20">
            <img src={Logo} className="h-10" alt="" />
            </div>
            <span className="text-base font-bold text-slate-900 tracking-tight">
              Municipality of <span className="text-emerald-600">Lupi</span>
            </span>
          </div>

          <a
            href="#login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </a>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            /* RESET PASSWORD FORM */
            <motion.div
              key="reset-form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Header Title */}
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Set New Password
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Your new password must be different from previously used
                  passwords.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* New Password Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-emerald-600" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm placeholder:text-slate-400 transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Meter Bar */}
                  {password.length > 0 && (
                    <div className="pt-2 space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-medium">
                          Strength:
                        </span>
                        <span className="font-bold text-slate-700">
                          {strength.label}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: strength.width }}
                          transition={{ duration: 0.3 }}
                          className={`h-full ${strength.color}`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-emerald-600" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm placeholder:text-slate-400 transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {confirmPassword.length > 0 && !passwordsMatch && (
                    <p className="text-xs text-rose-500 font-medium pt-0.5 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Passwords do not match
                    </p>
                  )}
                </div>

                {/* Live Criteria Checklist */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2.5">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Password Requirements
                  </span>
                  {criteria.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs"
                    >
                      {item.valid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
                      )}
                      <span
                        className={
                          item.valid
                            ? "text-slate-700 font-medium"
                            : "text-slate-400"
                        }
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isLoading || passedCount < 4 || !passwordsMatch}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer group"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <span>Update Password</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          ) : (
            /* SUCCESS CONFIRMATION STATE */
            <motion.div
              key="success-message"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", damping: 22 }}
              className="space-y-6 text-center py-4"
            >
              {/* Success Badge Icon */}
              <div className="relative inline-block">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.25, 1] }}
                  transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
                  className="w-20 h-20 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto shadow-inner"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-1 -right-1 text-emerald-500"
                >
                  <Sparkles className="w-6 h-6 fill-emerald-100" />
                </motion.span>
              </div>

              {/* Success Message Header */}
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Password Reset!
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Your password has been successfully updated. You can now log
                  in with your new credentials.
                </p>
              </div>

              {/* Continue Action Button */}
              <div className="pt-2">
                <Link
                  to="/login"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-sm font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
