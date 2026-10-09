import { motion, type Variants } from "framer-motion";
import { Mail, Phone, ExternalLink, ShieldCheck } from "lucide-react"; // Ensure lucide-react is installed

type Official = {
  image: string;
  name: string;
  title: string;
  department?: string;
  honorific?: string; // e.g., "Hon."
  email?: string;
  phone?: string;
  profileUrl?: string;
};

type CardProps = {
  councilor: Official;
  variants?: Variants;
  image: () => void;
};

export default function CouncilorCard({
  councilor,
  variants,
  image,
}: CardProps) {
  const honorific = councilor.honorific ?? "Hon.";

  return (
    <motion.div
      variants={variants}
      className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden text-center"
    >
      {/* Top Accent Bar: Deep Emerald to Gold Transition */}
      <div className="h-1.5 w-full bg-linear-to-r from-emerald-900 via-emerald-700 to-amber-500 group-hover:h-2 transition-all duration-300" />

      <div className="p-6 flex flex-col items-center">
        {/* Profile Image Frame */}
        <div className="relative mb-5 w-48 aspect-4/5 rounded-xl overflow-hidden bg-emerald-50 ring-4 ring-emerald-100/60 group-hover:ring-emerald-200 transition-all duration-300 shadow-inner">
          <img
            onClick={image}
            src={councilor.image}
            alt={`${honorific} ${councilor.name}`}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Official Seal / Badge Indicator */}
          <div className="absolute top-2.5 right-2.5 bg-emerald-950/80 backdrop-blur-md text-amber-400 p-1.5 rounded-full shadow-md border border-emerald-800/50">
            <ShieldCheck size={14} className="stroke-[2.5]" />
          </div>
        </div>

        {/* Department / Category Tag */}
        <div className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-3 py-0.5 rounded-full mb-2.5">
          {councilor.department || "City Council"}
        </div>

        {/* Official Name */}
        <h4 className="text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-emerald-800 transition-colors">
          <span className="text-slate-500 font-normal text-base block sm:inline mr-1">
            {honorific}
          </span>
          {councilor.name}
        </h4>

        {/* Official Title / Role */}
        <p className="text-sm font-medium text-slate-600 mt-1 line-clamp-2 min-h-[2.5rem]">
          {councilor.title}
        </p>

        {/* Dynamic Accent Divider */}
        <div className="w-10 h-[2px] bg-slate-200 my-4 group-hover:w-20 group-hover:bg-amber-400 transition-all duration-300" />

        {/* Contact / Action Triggers */}
        <div className="flex items-center justify-center gap-2 mt-auto pt-1">
          {councilor.email && (
            <a
              href={`mailto:${councilor.email}`}
              title="Send Email"
              className="p-2 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
            >
              <Mail size={18} />
            </a>
          )}
          {councilor.phone && (
            <a
              href={`tel:${councilor.phone}`}
              title="Call Office"
              className="p-2 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
            >
              <Phone size={18} />
            </a>
          )}
          {councilor.profileUrl && (
            <a
              href={councilor.profileUrl}
              title="View Official Profile"
              className="p-2 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
