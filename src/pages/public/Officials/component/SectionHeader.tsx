import { type Variants, motion } from "framer-motion"
import { Building2 } from "lucide-react";
type SectionHeaderProps = {
    variants: Variants;

}
export default function SectionHeader({variants} : SectionHeaderProps){
    return(
         <motion.div
          variants={variants}
          className="flex flex-col items-center text-center mb-16"
        >
          <motion.div
            variants={variants}
            className="inline-flex items-center gap-2 rounded-full lg:mt-5 md:mt-5 mt-10 border border-emerald-200 bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur-md mb-3"
          >
            <Building2 className="h-4 w-4 text-emerald-600" />
            <span>Municipal Administration</span>
          </motion.div>

          <motion.h2
            variants={variants}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900"
          >
            Meet Our{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Local Leadership
            </span>
          </motion.h2>

          <motion.p
            variants={variants}
            className="mt-3 max-w-xl text-base text-slate-600 font-medium"
          >
            Dedicated leaders serving Lupi with integrity, commitment, and
            vision.
          </motion.p>
        </motion.div>
    )
}