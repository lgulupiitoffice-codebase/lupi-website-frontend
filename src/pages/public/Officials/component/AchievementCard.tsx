import { type Variants, motion } from "framer-motion";
import {  ArrowUpRight, Award, FolderKanban, Layers } from "lucide-react";
import Pattern1 from "@/assets/pattern/pattern1-emerald.svg";
import Image1 from "@/assets/mayor-webp/mayor-1.webp";
import Image2 from "@/assets/mayor-webp/mayor-2.webp";
import Image3 from "@/assets/mayor-webp/mayor-3.webp";
import Image4 from "@/assets/mayor-webp/mayor-4.webp";

type AchievementItem = {
  id?: string | number;
  image: string;
  title?: string;
  category?: string;
  link?: string;
};

type AchievementCardProps = {
  variants?: Variants;
  achievements?: AchievementItem[];
  mayorName?: string;
};

export default function AchievementCard({
  variants,
  achievements,
  mayorName = "Christopher V. Jacinto",
}: AchievementCardProps) {
  // Default items array if props aren't explicitly passed
  const items: AchievementItem[] = achievements || [
    {
      id: 1,
      image: Image1,
      title: "Infrastructure Development",
      category: "Public Works",
      link: "#",
    },
    {
      id: 2,
      image: Image2,
      title: "Community Healthcare Expansion",
      category: "Health Services",
      link: "#",
    },
    {
      id: 3,
      image: Image3,
      title: "Educational Scholarship Grant",
      category: "Youth & Education",
      link: "#",
    },
    {
      id: 4,
      image: Image4,
      title: "Sustainable Green Initiatives",
      category: "Environment",
      link: "#",
    },
  ];

  return (
    <motion.div
      variants={variants}
      className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-emerald-950/5 min-h-[500px]"
    >
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-900 via-emerald-600 to-amber-500 z-20" />

      {/* Background Pattern Overlay */}
      <div className="absolute top-0 inset-x-0 opacity-15 pointer-events-none select-none z-0">
        <img
          src={Pattern1}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Header & Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
         
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">
            Executive Report
          </span>
        </div>

        <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Key Accomplishments & Vision
        </h4>

        <p className="text-slate-600 text-sm sm:text-base mt-2 mb-6 leading-relaxed max-w-2xl">
          Highlighting the priority initiatives, infrastructure, and social programs led under the administration of Mayor{" "}
          <span className="font-semibold text-slate-900">{mayorName}</span>.
        </p>

        {/* Executive Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-8 p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              <span>Projects</span>
            </div>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              50+
            </span>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left border-x border-slate-200/80 px-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <FolderKanban className="w-3.5 h-3.5 text-emerald-700" />
              <span>Sector</span>
            </div>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              100%
            </span>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left pl-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-amber-600" />
              <span>Status</span>
            </div>
            <span className="text-xl sm:text-2xl font-black text-emerald-800 mt-0.5">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Project Gallery Container */}
      <div className="relative z-10 w-full rounded-2xl bg-slate-950 p-4 sm:p-5 border border-slate-800 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Project Gallery & Milestones
            </p>
          </div>
          <span className="text-[11px] font-semibold text-emerald-400">
            {items.length} Highlighted
          </span>
        </div>

        {/* Responsive Grid Gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {items.map((item, index) => (
            <a
              key={item.id || index}
              href={item.link || "#"}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-square bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 block focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title || `Achievement ${index + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content Overlay */}
              <div className="absolute inset-0 p-2.5 flex flex-col justify-between z-10">
                <div className="self-end">
                  <div className="p-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-y-0 -translate-y-1">
                    <ArrowUpRight size={12} />
                  </div>
                </div>

                <div>
                  {item.category && (
                    <span className="text-[9px] font-bold tracking-wider uppercase text-amber-400 block line-clamp-1">
                      {item.category}
                    </span>
                  )}
                  {item.title && (
                    <p className="text-xs font-bold text-white line-clamp-1 group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </p>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}