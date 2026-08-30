import { IoNotificationsSharp } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LuBuilding2 } from "react-icons/lu";
import Pattern from "@/assets/pattern/intersecting-waves-split-white.svg";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const cardData = [
    {
      title: "Total Announcements",
      value: 30,
      icon: <FaRegCalendarAlt />,
      color: "text-emerald-700",
    },
    {
      title: "Total Projects",
      value: 30,
      icon: <LuBuilding2 />,
      color: "text-cyan-600",
    },
    {
      title: "Total Announcements",
      value: 30,
      icon: <FaRegCalendarAlt />,
      color: "text-yellow-600",
    },
    {
      title: "Total Announcements",
      value: 30,
      icon: <FaRegCalendarAlt />,
    },
  ];
  const animate = useInOutAnimation();
  return (
    <motion.div
      variants={animate.containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.25 }}
      className="w-full min-h-screen bg-slate-50 px-6 pt-10 flex flex-col gap-3"
    >
      <motion.h1
        variants={animate.itemVariants}
        className="font-extrabold text-2xl tracking-wide "
      >
        Hi there, Admin!
      </motion.h1>
      <motion.div
        variants={animate.itemVariants}
        className="w-full relative rounded-lg h-80 bg-linear-to-r from-emerald-950 via-emerald-900 to-teal-900 p-5"
      >
        <span className="flex gap-2 items-center text-slate-50">
          <IoNotificationsSharp className="text-xl " />
          <p className="poppins-semibold text-lg">Hotlines</p>
        </span>
        <div className="absolute inset-x-0 bottom-0">
          <img src={Pattern} className="object-cover -scale-y-100" alt="" />
        </div>
      </motion.div>
      <div className="w-full grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5">
        {cardData.map((data, idx) => (
          <motion.div
            variants={animate.itemVariants}
            key={idx}
            className="w-full h-40 rounded-2xl relative border border-slate-300 shadow-lg p-3 overflow-hidden "
          >
            <span
              className={`absolute ${data.color} right-2 bottom-2 text-8xl opacity-30`}
            >
              {data.icon}
            </span>
            <h1 className="text-lg">{data.title}</h1>
            <span className="absolute bottom-15 left-15 tracking-wider font-extrabold text-5xl bg-linear-to-tr from-emerald-950 via-emerald-900 to-teal-950 bg-clip-text text-transparent">
              {data.value}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
