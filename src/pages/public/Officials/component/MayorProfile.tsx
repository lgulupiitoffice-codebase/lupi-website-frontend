import { type Variants, motion } from "framer-motion";
import { Quote, Mail, Phone, Building2 } from "lucide-react";
import { FaAward } from "react-icons/fa6";

type MayorData = {
  name: string;
  imageMayor: string;
  quote: string;
  honorific?: string; // Default: "Hon."
  title?: string; // Default: "Municipal Mayor"
  term?: string; // e.g., "2025 – 2028"
  email?: string;
  phone?: string;
  officeLocation?: string;
};

type MayorProfileProps = {
  variant?: Variants;
  mayorData: MayorData;
  image: () => void;
};

export default function MayorProfile({
  variant,
  mayorData,
  image,
}: MayorProfileProps) {
  const honorific = mayorData.honorific ?? "Hon.";
  const title = mayorData.title ?? "Municipal Mayor";

  return (
    <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left p-6 sm:p-8 relative">
      {/* Photo Container with Executive Framing */}
      <motion.div variants={variant} className="relative mb-8 group">
        {/* Layered Accent Glow/Frame */}
        <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-emerald-900 via-emerald-600 to-amber-400 opacity-80 blur-xs group-hover:opacity-100 transition duration-500" />

        <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-2xl overflow-hidden bg-emerald-950 ring-4 ring-white shadow-2xl">
          <img
            onClick={image}
            src={mayorData.imageMayor}
            alt={`${honorific} ${mayorData.name}`}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="eager"
          />
        </div>

        {/* Floating Official Award Badge */}
        <div className="absolute -bottom-3 -right-3 bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 p-3 rounded-2xl shadow-xl ring-4 ring-white flex items-center justify-center">
          <FaAward className="h-6 w-6 text-slate-900" />
        </div>
      </motion.div>

      {/* Official Status Tag */}
      <motion.div variants={variant} className="mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1 rounded-full shadow-xs">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          Chief Executive
        </span>
      </motion.div>

      {/* Name */}
      <motion.h3
        variants={variant}
        className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
      >
        <span className="text-slate-500 font-normal text-xl sm:text-2xl block sm:inline mr-2">
          {honorific}
        </span>
        {mayorData.name}
      </motion.h3>

      {/* Title & Term */}
      <motion.div
        variants={variant}
        className="mt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2"
      >
        <p className="text-base sm:text-lg font-bold text-emerald-800">
          {title}
        </p>
        {mayorData.term && (
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
            Term: {mayorData.term}
          </span>
        )}
      </motion.div>

      {/* Mayor's Executive Quote Box */}
      <motion.div
        variants={variant}
        className="mt-6 p-5 sm:p-6 bg-gradient-to-br from-emerald-50/60 to-slate-50 border border-emerald-100 rounded-2xl relative shadow-xs max-w-lg w-full"
      >
        <Quote className="h-8 w-8 text-emerald-300/60 absolute top-4 left-4 -z-0 rotate-180" />
        <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed relative z-10 font-serif pt-2">
          "{mayorData.quote}"
        </p>
      </motion.div>

      {/* Optional Office Contact / Location Footer */}
      {(mayorData.email || mayorData.phone || mayorData.officeLocation) && (
        <motion.div
          variants={variant}
          className="mt-6 pt-5 border-t border-slate-200/80 w-full max-w-lg flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-slate-600"
        >
          {mayorData.officeLocation && (
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span>{mayorData.officeLocation}</span>
            </div>
          )}
          {mayorData.email && (
            <a
              href={`mailto:${mayorData.email}`}
              className="flex items-center gap-1.5 hover:text-emerald-800 transition-colors"
            >
              <Mail className="w-4 h-4 text-emerald-700" />
              <span>{mayorData.email}</span>
            </a>
          )}
          {mayorData.phone && (
            <a
              href={`tel:${mayorData.phone}`}
              className="flex items-center gap-1.5 hover:text-emerald-800 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>{mayorData.phone}</span>
            </a>
          )}
        </motion.div>
      )}
    </div>
  );
}
