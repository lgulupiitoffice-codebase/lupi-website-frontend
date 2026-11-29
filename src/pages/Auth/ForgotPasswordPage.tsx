import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  KeyRound,
  Sparkles,
} from "lucide-react";
import Logo from "../../assets/lgulogo.png";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import { getOTP } from "@/axios/auth/getotp";
import { verifyOTP } from "@/axios/auth/verifyotp";
import ResetPasswordForm from "./components/ResetPasswordForm";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const [otpVerifed, setOtpVerified] = useState(false);

  // OTP State & Refs
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer Effect
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (resendCountdown > 0) {
      timer = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCountdown]);

  // Handle OTP Input Changes & Auto-Focus
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Keyboard Navigation (Backspace & Arrows)
  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Clipboard Paste Support for 4-digit OTP
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d+$/.test(pastedData)) return;

    const digits = pastedData.slice(0, 4).split("");
    const newOtp = [...otp];

    digits.forEach((digit, idx) => {
      newOtp[idx] = digit;
      if (inputRefs.current[idx]) {
        inputRefs.current[idx]!.value = digit;
      }
    });

    setOtp(newOtp);
    const focusIndex = Math.min(digits.length, 3);
    inputRefs.current[focusIndex]?.focus();
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  // Handle Form Submission to Request OTP
  const handleGetOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter a valid email address.");
      return;
    }
    try {
      setIsLoading(true);
      const response = await getOTP(email);

      if (!response.otpSent) {
        toast.error(
          response.message || "Failed to send OTP. Please try again.",
        );
        return;
      }
      toast.success(response.message || "OTP sent successfully!");
      setIsLoading(false);
      setIsSuccess(true);
      setResendCountdown(30);
    } catch (err: unknown) {
      const error = err as AxiosError<{ message?: string }>;
      toast.error(
        error.response?.data.message ||
          "An error occurred while sending the reset code.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  //Handle Form Submission to Verify OTP
  const handleVerifyOtp = async () => {
    if (!isOtpComplete) return;

    try {
      setIsLoading(true);

      const response = await verifyOTP(email, otp.join(""));

      if (!response.resetVerified) {
        toast.error(
          response.message || "Failed to verify OTP. Please try again.",
        );
        setIsLoading(false);
        setOtp(["", "", "", ""]);
        cursor: inputRefs.current[0]?.focus();
        return;
      }
      toast.success(
        response.message ||
          "OTP verified successfully! You can now reset your password.",
      );
      localStorage.setItem("email", email);
      setIsLoading(false);
      setOtpVerified(true);
    } catch (err: unknown) {
      const error = err as AxiosError<{ message?: string }>;
      toast.error(
        error.response?.data.message ||
          "An error occurred while verifying the OTP.",
      );
      setIsLoading(false);
      setOtp(["", "", "", ""]);
      cursor: inputRefs.current[0]?.focus();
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
      {!otpVerifed ? (
        <>
          {/* Main Card Container */}

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-100/80 p-6 sm:p-8 lg:p-10 relative z-10 overflow-hidden"
          >
            {/* Top Header / Branding */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-500/20 text-white rounded-xl shadow-md shadow-emerald-600/20">
                  <img src={ Logo} className="h-10"/>
                </div>
                <span className="text-base font-bold text-slate-900 tracking-tight">
                  Municipality of <span className="text-emerald-600">Lupi</span>
                </span>
              </div>

              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>

            {/* Animated Form State Switcher */}
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                /* STEP 1: Request Reset Link Form */
                <motion.div
                  key="request-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Icon & Title Header */}
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                      <KeyRound className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      Forgot Password?
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      No worries! Enter the email address associated with your
                      account and we’ll send you a password reset code.
                    </p>
                  </div>

                  {/* Form Input */}
                  <form onSubmit={handleGetOTP} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-emerald-600" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm placeholder:text-slate-400 transition-all outline-none"
                        />
                      </div>
                    </div>

                    {/* Submit Action Button */}
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-3.5 disabled:cursor-not-allowed px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-70 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer group`}
                    >
                      {isLoading ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <span>Send Reset Code</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </motion.button>
                  </form>

                  {/* Footer Note */}
                  <div className="pt-2 text-center text-xs text-slate-400">
                    Remembered your password?{" "}
                    <Link
                      to="/login"
                      className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      Sign in here
                    </Link>
                  </div>
                </motion.div>
              ) : (
                /* STEP 2: Enhanced 4-Digit OTP Verification */
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, type: "spring", damping: 22 }}
                  className="space-y-6 text-center py-2"
                >
                  {/* Success Badge Icon */}
                  <div className="relative inline-block">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.25, 1] }}
                      transition={{
                        delay: 0.1,
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                      className="w-16 h-16 rounded-full bg-emerald-100/80 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto shadow-inner shadow-emerald-200/50"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -top-1 -right-1 text-emerald-500 drop-shadow-xs"
                    >
                      <Sparkles className="w-5 h-5 fill-emerald-100" />
                    </motion.span>
                  </div>

                  {/* Success Message Header */}
                  <div className="space-y-2">
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      Check Your Email
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
                      We sent a 4-digit code to <br />
                      <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200/80 inline-block mt-1 shadow-2xs">
                        {email}
                      </span>
                    </p>
                  </div>

                  {/* OTP Inputs & Action Area */}
                  <div className="space-y-5 pt-2">
                    {/* 4 Animated OTP Input Boxes */}
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            staggerChildren: 0.08,
                            delayChildren: 0.15,
                          },
                        },
                      }}
                      className="flex justify-center items-center gap-3 w-full"
                    >
                      {otp.map((digit, index) => (
                        <motion.div
                          key={index}
                          variants={{
                            hidden: { opacity: 0, y: 15, scale: 0.8 },
                            visible: { opacity: 1, y: 0, scale: 1 },
                          }}
                        >
                          <input
                            ref={(el) => {
                              inputRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) =>
                              handleOtpChange(index, e.target.value)
                            }
                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                            onPaste={handleOtpPaste}
                            className="w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-bold text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-2xl outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 transition-all duration-200 shadow-2xs hover:border-slate-300"
                          />
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Primary Action Button */}
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleVerifyOtp}
                      disabled={!isOtpComplete || isLoading}
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isLoading ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <span>Verify Code</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>

                    {/* Resend Action Button */}
                    <button
                      type="button"
                      onClick={handleGetOTP}
                      disabled={resendCountdown > 0 || isLoading}
                      className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-60 text-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isLoading ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                      ) : resendCountdown > 0 ? (
                        <span>
                          Resend code in{" "}
                          <strong className="text-slate-900">
                            {resendCountdown}s
                          </strong>
                        </span>
                      ) : (
                        <span>
                          Didn't receive email?{" "}
                          <strong className="text-emerald-600 underline underline-offset-2">
                            Click to resend
                          </strong>
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Return Link */}
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setOtp(["", "", "", ""]);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Try another email address</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      ) : (
        <ResetPasswordForm />
      )}
    </div>
  );
}
