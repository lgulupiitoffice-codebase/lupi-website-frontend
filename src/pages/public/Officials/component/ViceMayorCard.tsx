import { motion, type Variants } from "framer-motion";
import { Quote, ShieldCheck, Mail, Phone } from "lucide-react"; // Ensure lucide-react is installed

type ViceMayorData = {
  image: string;
  name: string;
  title: string;
  message: string;
  honorific?: string; // e.g. "Hon."
  badgeText?: string; // Default: "Presiding Officer"
  email?: string;
  phone?: string;
};

type CardProps = {
  viceMayor: ViceMayorData;
  pattern?: string;
  variants?: Variants;
  image: () => void;
};

export default function ViceMayorCard({
  viceMayor,
  variants,
  pattern,
  image,
}: CardProps) {
  const honorific = viceMayor.honorific ?? "Hon.";
  const badgeText = viceMayor.badgeText ?? "Presiding Officer";

  return (
    <motion.div
      variants={variants}
      className="w-full max-w-2xl mx-auto mb-16 text-center"
    >
      <div className="group relative bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xl shadow-emerald-950/5 flex flex-col items-center overflow-hidden">
        {/* Top Accent Gradient Bar */}
        <div className="absolute top-0 inset-x-0 h-2 bg-linear-to-r from-emerald-900 via-emerald-600 to-amber-500" />

        {/* Background Pattern Overlay */}
        {pattern && (
          <div className="absolute bottom-0 inset-x-0 opacity-15 pointer-events-none select-none">
            <img
              src={pattern}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover -scale-y-100"
            />
          </div>
        )}

        {/* Featured Profile Image with Double Ring & Seal */}
        <div className="relative z-10 mb-5">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl p-1 bg-linear-to-b from-emerald-600 to-amber-400 shadow-lg">
            <img
              src={viceMayor.image}
              onClick={image}
              alt={`${honorific} ${viceMayor.name}`}
              className="w-full h-full object-cover object-top rounded-xl cursor-pointer bg-emerald-50"
              loading="lazy"
            />
          </div>

          {/* Official Verification Badge */}
          <div className="absolute -bottom-2 -right-2 bg-emerald-950 text-amber-400 p-2 rounded-full shadow-md border-2 border-white">
            <ShieldCheck size={20} className="stroke-[2.5]" />
          </div>
        </div>

        {/* Role & Title Tag */}
        <div className="relative z-10 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1 rounded-full mb-3">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          {badgeText}
        </div>

        {/* Official Name */}
        <h3 className="relative z-10 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          <span className="text-slate-500 font-normal text-xl block sm:inline mr-1.5">
            {honorific}
          </span>
          {viceMayor.name}
        </h3>

        {/* Designation */}
        <p className="relative z-10 text-sm sm:text-base font-semibold text-emerald-800 mt-1 mb-6">
          {viceMayor.title}
        </p>

        {/* Executive Statement / Message Block */}
        <div className="relative z-10 bg-slate-50/80 border border-slate-200/60 rounded-2xl p-5 sm:p-6 max-w-xl w-full">
          <Quote className="w-6 h-6 text-emerald-700/30 mb-2 mx-auto rotate-180" />
          <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed font-serif">
            "{viceMayor.message}"
          </p>
        </div>

        {/* Optional Direct Contact Triggers */}
        {(viceMayor.email || viceMayor.phone) && (
          <div className="relative z-10 flex items-center justify-center gap-3 mt-6 pt-2 border-t border-slate-100 w-full max-w-xs">
            {viceMayor.email && (
              <a
                href={`mailto:${viceMayor.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Mail size={15} />
                <span>Contact Office</span>
              </a>
            )}
            {viceMayor.phone && (
              <a
                href={`tel:${viceMayor.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Phone size={15} />
                <span>Call Hotline</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
