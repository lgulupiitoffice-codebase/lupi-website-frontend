import React, { useState } from "react";
import { Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import Logo from "@/assets/lgulogo.png";
import BackHomeButton from "@/components/Buttons/BackHome";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { loginApi } from "@/axios/auth/auth-api";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginApi({
        email,
        password,
      });

      if (response.success) {
        setAuth(response.data.accessToken, response.data.user);

        toast.success(response.message);

        navigate("/admin-dashboard");
        localStorage.setItem("accountId", response.data.user.id);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Login failed. Please try again.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-slate-50 p-4 sm:p-6 lg:p-8">
      <BackHomeButton />
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Brand Hero Section (Hidden on small screens) */}
        <div className="hidden lg:flex flex-col justify-between p-12 background-emerald text-white relative overflow-hidden">
          {/* Subtle Background Art */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-teal-300/20 blur-3xl pointer-events-none" />

          {/* Logo / Header */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
              <img src={Logo} alt="" className="h-15" />
            </div>
            <p className="text-xl font-bold tracking-tight text-white flex flex-col justify-center">
              <span>Official Website</span>
              Municipality of <span className="text-emerald-300">Lupi</span>
            </p>
          </div>

          {/* Value Proposition */}
          <div className="relative z-10 space-y-4 max-w-md">
            <h2 className="text-3xl  font-extrabold leading-tight">
              Manage municipal operations with efficiency, simplicity, and
              confidence.
            </h2>
            <p className="text-sm text-emerald-100/80 leading-relaxed">
              Manage municipal content, monitor website activities, and deliver
              accessible digital services guide to the people of Lupi.
            </p>
          </div>

          {/* Footer Note */}
          <div className="relative z-10 text-xs text-emerald-200/60 font-medium">
            © {new Date().getFullYear()} LGU Municipality of Lupi. All rights
            reserved.
          </div>
        </div>

        {/* Right Side: Login Form Section */}
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          {/* Mobile Logo Branding (Visible only on mobile/tablet) */}
          <div className="flex lg:hidden items-center gap-2.5 mb-8">
            <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-lg font-bold text-slate-900">
              Acme<span className="text-emerald-600">Corp</span>
            </span>
          </div>

          {/* Form Header */}
          <div className="space-y-2 mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500">
              Please enter your details to sign in to your account.
            </p>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-xs text-slate-400 uppercase tracking-wider font-semibold absolute">
              Log in your Account
            </span>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm placeholder:text-slate-400 transition-all outline-hidden"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm placeholder:text-slate-400 transition-all outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                />
                <span>Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl disabled:cursor-not-allowed bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              {loading ? (
                <>
                  <span>Signing in...</span>
                  <div className="w-5 h-5 rounded-full border-white border-2 border-t-transparent animate-spin"></div>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
