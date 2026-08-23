import { motion } from "framer-motion";
import { Building2, Quote } from "lucide-react";
import Mayor from "@/assets/Official-Mayor.jpg";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import Pattern1 from "@/assets/pattern/pattern1-emerald.svg";
import ViceMayorCard from "./component/ViceMayorCard";
import CouncilorCard from "./component/CouncilorCard";
import AchievementCard from "./component/AchievementCard";
import MayorProfile from "./component/MayorProfile";

export default function Officials() {
  const animate = useInOutAnimation();

  // Vice Mayor Data
  const viceMayor = {
    name: "Hon. Maria Clara Santos",
    title: "Municipal Vice Mayor",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    message:
      "Working hand-in-hand with the council to legislate programs that uplift every Lupinian family.",
  };

  // Councilors with full name + official title
  const councilorItems = [
    {
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Juan Dela Cruz",
      title: "Sangguniang Bayan Member",
    },
    {
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Elena G. Torres",
      title: "Sangguniang Bayan Member",
    },
    {
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Ricardo P. Dalisay",
      title: "Sangguniang Bayan Member",
    },
    {
      image:
        "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Sofia M. Aquino",
      title: "Sangguniang Bayan Member",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Mark Anthony Ramos",
      title: "Sangguniang Bayan Member",
    },
    {
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      name: "Hon. Angela K. Mendoza",
      title: "Sangguniang Bayan Member",
    },
  ];

  const mayorData = {
    name: "Christopher V. Jacinto",
    imageMayor: Mayor,
    quote:
      " Ang ating layunin ay maghatid ng tapat, mabilis, at de-kalidad na serbisyo para sa bawat pamilyang Lupinian. Samahan ninyo kami sa pagbuo ng mas progresibong bayan.",
  };

  return (
    <section
      id="officials"
      className="relative min-h-screen w-full bg-slate-50 px-4 sm:px-8 flex flex-col py-16 sm:py-24 items-center justify-center overflow-hidden font-sans"
    >
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.15 }}
        className="relative z-10 mx-auto w-full max-w-7xl flex flex-col items-center"
      >
        {/* ================= 1. SECTION HEADER ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="flex flex-col items-center text-center mb-16"
        >
          <motion.div
            variants={animate.itemVariants}
            className="inline-flex items-center gap-2 rounded-full lg:mt-5 md:mt-5 mt-10 border border-emerald-200 bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur-md mb-3"
          >
            <Building2 className="h-4 w-4 text-emerald-600" />
            <span>Municipal Administration</span>
          </motion.div>

          <motion.h2
            variants={animate.itemVariants}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900"
          >
            Meet Our{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Local Leadership
            </span>
          </motion.h2>

          <motion.p
            variants={animate.itemVariants}
            className="mt-3 max-w-xl text-base text-slate-600 font-medium"
          >
            Dedicated leaders serving Lupi with integrity, commitment, and
            vision.
          </motion.p>
        </motion.div>

        {/* ================= 2. MAYOR SECTION & GALLERY ================= */}
        <div className="w-full mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Side: Mayor Profile */}
            <MayorProfile
              mayorData={mayorData}
              variant={animate.itemVariants}
            />

            {/* Right Side: Mayor's Achievements & Interactive Gallery */}
            <AchievementCard variants={animate.itemVariants} />
          </div>
        </div>

        {/* ================= 3. VICE MAYOR SECTION (CENTERED) ================= */}
        <ViceMayorCard
          variants={animate.itemVariants}
          viceMayor={viceMayor}
          pattern={Pattern1}
        />
        {/* ================= 4. COUNCILORS SECTION (GRID OF 3) ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.25 }}
          variants={animate.containerVariants}
          className="w-full"
        >
          <div className="text-center mb-10">
            <motion.h3
              variants={animate.itemVariants}
              className="text-2xl sm:text-3xl font-extrabold text-slate-900"
            >
              Sangguniang Bayan Members
            </motion.h3>
            <motion.p
              variants={animate.itemVariants}
              className="text-slate-600 text-sm mt-1"
            >
              Dedicated councilors working for legislative excellence.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {councilorItems.map((councilor, idx) => (
              <CouncilorCard
                councilor={councilor}
                key={idx}
                variants={animate.itemVariants}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
