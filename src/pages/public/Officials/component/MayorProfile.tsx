import { type Variants, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FaAward } from "react-icons/fa6";

type MayorProfileProps = {
  variant: Variants;
  mayorData: {
    name: string;
    imageMayor: string;
    quote: string;
  };
};
export default function MayorProfile({
  variant,
  mayorData,
}: MayorProfileProps) {
  return (
    <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left  p-6 sm:p-8 relative overflow-hidden">
      <motion.div variants={variant} className="relative mb-6 group">
        <img
          src={mayorData.imageMayor}
          alt="Municipal Mayor"
          className="w-56 h-72 sm:w-64 sm:h-80 rounded-2xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute -bottom-3 -right-3  text-emerald-700 rounded-2xl ">
          <FaAward className="h-10 w-10" />
        </div>
      </motion.div>

      <motion.h3
        variants={variant}
        className="text-2xl sm:text-3xl font-extrabold text-slate-900"
      >
        Hon. {mayorData.name}
      </motion.h3>
      <motion.p
        variants={variant}
        className="text-base font-semibold text-emerald-700 mt-1"
      >
        Municipal Mayor
      </motion.p>

      {/* Mayor's Message */}
      <motion.div
        variants={variant}
        className="mt-6 pt-6 border-t border-slate-100 relative"
      >
        <Quote className="h-8 w-8 text-emerald-200 absolute -top-4 left-0 z-0" />
        <p className="text-sm sm:text-base text-slate-600 italic leading-relaxed relative z-10">
          "{mayorData.quote}"
        </p>
      </motion.div>
    </div>
  );
}
