import { motion } from "framer-motion";
import Mayor from "@/assets/Official-Mayor.jpg";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import Pattern1 from "@/assets/pattern/pattern1-emerald.svg";
import ViceMayorCard from "./component/ViceMayorCard";
import CouncilorCard from "./component/CouncilorCard";
import AchievementCard from "./component/AchievementCard";
import MayorProfile from "./component/MayorProfile";
import SectionHeader from "./component/SectionHeader";
import ViceMayor from "../../../assets/officials/agravante.jpg";
import Councilor1 from "@/assets/officials/diamante.jpg";
import Councilor2 from "@/assets/officials/ambo.jpg";
import Councilor3 from "@/assets/officials/marvida.jpg";
import Councilor4 from "@/assets/officials/sarol.jpg";

export default function Officials() {
  const animate = useInOutAnimation();

  // Vice Mayor Data
  const viceMayor = {
    name: "Hon. Noel Agravante",
    title: "Municipal Vice Mayor",
    image: ViceMayor,
    message:
      "Working hand-in-hand with the council to legislate programs that uplift every Lupinian family.",
  };

  // Councilors with full name + official title
  const councilorItems = [
    {
      image: Councilor1,
      name: "Hon. Marilyn D. Diamante",
      title: "Sangguniang Bayan Member",
    },
    {
      image: Councilor2,
      name: "Hon. Ambrosio L. Abergos",
      title: "Sangguniang Bayan Member",
    },
    {
      image: Councilor3,
      name: "Hon. James King N. Marvida",
      title: "Sangguniang Bayan Member",
    },
    {
      image: Councilor4,
      name: "Hon. Eleonor P. Sarol",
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
        <SectionHeader variants={animate.itemVariants} />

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
