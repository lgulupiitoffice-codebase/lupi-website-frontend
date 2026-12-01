import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCalendar, LuBuilding2, LuX, LuMaximize2 } from "react-icons/lu";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import Img1 from "@/assets/gallery/webp/image_lupi11.webp";
import Img2 from "@/assets/news/image_lupi6.jpg";
import Img3 from "@/assets/stage.jpg";
import Img4 from "@/assets/pamana.jpg";
import Img5 from "@/assets/lupi-park.jpg";
import Img6 from "@/assets/rescue-vehicle.jpg";
import Img7 from "@/assets/lupi-assistance.jpg";



interface InfrastructureProject {
  id: string;
  title: string;
  date: string;
  image: string;
}

const INFRASTRUCTURE_PROJECTS: InfrastructureProject[] = [
  {
    id: "1",
    title: "PNR Train Station",
    date: "",
    image: Img1,
  },
  {
    id: "2",
    title: "Mutli-Purpose Covered Court",
    date: "",
    image: Img2,
  },
  {
    id: "3",
    title: "Lupi Town Plaza Renovation",
    date: "",
    image: Img3,
  },
  {
    id: "4",
    title: "PAMANA Project",
    date: "",
    image: Img4,
  },
  {
    id: "5",
    title: "Lupi Heroes' Park",
    date: "",
    image: Img5,
  },
   {
    id: "6",
    title: "New Rescue Vehicle",
    date: "",
    image: Img6,
  },
     {
    id: "7",
    title: "Lupi MPS Motorist Assistance Center",
    date: "",
    image: Img7,
  },
];

export default function InfrastructureGallery() {
  const animate = useInOutAnimation();
  const [selectedProject, setSelectedProject] =
    useState<InfrastructureProject | null>(null);

  return (
    <motion.div
      variants={animate.containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 md:p-8 lg:p-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <motion.div
          variants={animate.itemVariants}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200"
        >
          <div className="flex items-center gap-3.5 mt-20">
            <div className="p-3 rounded-2xl bg-emerald-700 text-white shadow-md shadow-emerald-700/20">
              <LuBuilding2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900">
                Infrastructure{" "}
                <span className="bg-linear-to-r from-emerald-700 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
                  Gallery
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                Municipality of Lupi infrastructure projects & development
                milestones
              </p>
            </div>
          </div>

          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold w-fit">
            {INFRASTRUCTURE_PROJECTS.length} Projects
          </span>
        </motion.div>

        {/* Responsive Gallery Grid */}
        <motion.div
          variants={animate.itemVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {INFRASTRUCTURE_PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              variants={animate.itemVariants}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedProject(project)}
              className="group bg-white rounded-3xl border border-slate-200/80 hover:border-emerald-300 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
                  <span className="p-2 rounded-xl bg-white/90 text-slate-900 shadow-md backdrop-blur-xs">
                    <LuMaximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Title & Date Only */}
              <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                <h2 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                  {project.title}
                </h2>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 pt-1 border-t border-slate-100">
                  <span>{project.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Preview Modal (Image, Title, Date) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 p-2 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white transition-colors cursor-pointer z-20"
              >
                <LuX className="w-5 h-5" />
              </button>

              <div className="w-full max-h-[65vh] bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 leading-snug">
                  {selectedProject.title}
                </h3>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-700">
                  <LuCalendar className="w-4 h-4" />
                  <span>{selectedProject.date}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
