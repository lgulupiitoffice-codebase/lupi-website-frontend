import { updateAccount, type Account } from "@/axios/account/account-api";
import { User, X, Mail, ShieldCheck, Save } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type AccountModalProps = {
  closeModal: () => void;
  account: Account | undefined;
  onUpdated: () => void;
};

export default function AccountModal({
  closeModal,
  account,
  onUpdated,
}: AccountModalProps) {
  const id = account?._id || "";
  const [firstName, setFirstName] = useState(account?.firstName || "");
  const [lastName, setLastName] = useState(account?.lastName || "");

  const role = account?.role;
  const [email, setEmail] = useState(account?.email || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!account) return;

    setFirstName(account.firstName || "");
    setLastName(account.lastName || "");
    setEmail(account.email || "");
  }, [account]);

  // Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const response = await updateAccount(id, {
        firstName,
        lastName,
        email,
      });
      onUpdated();
      toast.success("Account updated");
      closeModal();
      console.log(response);
    } catch (error) {
      toast.error("Failed to update account:" + error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fadeIn">
      {/* Main Modal Card */}
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200/80 overflow-hidden relative transition-all">
        {/* Top Banner Header (Preserved Theme Colors) */}
        <div className="relative bg-linear-to-r from-emerald-900 via-teal-800 to-slate-900 px-6 pt-7 pb-8 text-white">
          {/* Decorative Ambient Glow */}
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 h-20 w-40 rounded-full bg-teal-400/10 blur-xl pointer-events-none" />

          {/* Close Button */}
          <button
            type="button"
            onClick={closeModal}
            className="absolute top-4 z-80 right-4 h-9 w-9 rounded-xl bg-white/10 hover:bg-red-500/80 border border-white/15 flex items-center justify-center text-white/80 hover:text-white backdrop-blur-md transition-all duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Admin Profile Info */}
          <div className="flex items-center gap-4 relative z-10 pr-8">
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-white/10 border border-white/25 flex items-center justify-center text-emerald-300 backdrop-blur-md shadow-inner">
                <User className="w-8 h-8" />
              </div>
              {/* Online / Active Indicator */}
              <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-white truncate">
                  {firstName} {lastName}
                </h2>
              </div>

              {/* Position Badge */}
              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/25 text-emerald-200 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>{role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-7 space-y-5 bg-slate-50/50"
        >
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Account Details
              </h3>
              <p className="text-xs text-slate-500">
                Update your personal information and contact email.
              </p>
            </div>
          </div>

          {/* First Name & Last Name Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="firstName"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                First Name
              </label>
              <div className="relative">
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  defaultValue={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter first name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-600/15 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="lastName"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Last Name
              </label>
              <div className="relative">
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  defaultValue={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-600/15 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs focus:border-teal-600 focus:outline-none focus:ring-3 focus:ring-teal-600/15 transition-all"
              />
            </div>
          </div>

          {/* Footer / Save Action */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-200/80">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2.5 rounded-xl  text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              disabled={isSubmitting}
              type="submit"
              className="inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-emerald-800 via-teal-700 to-slate-800 hover:from-emerald-700 hover:via-teal-600 hover:to-slate-700 shadow-md shadow-teal-900/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4 text-emerald-300" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
