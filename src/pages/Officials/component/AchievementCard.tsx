import { type Variants, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Pattern1 from "@/assets/pattern/pattern1-emerald.svg";
import AccordionGallery from "@/components/Gallery/AccordionGallery";

type AchivementCardProps = {
  variants: Variants;
};

export default function AchievementCard({ variants }: AchivementCardProps) {
  const items = [
    {
      image: "https://picsum.photos/id/1015/900/1200",
      label: "Canyon",
      link: "#",
    },
    {
      image: "https://picsum.photos/id/1018/900/1200",
      label: "Ridgeline",
      link: "#",
    },
    {
      image: "https://picsum.photos/id/1039/900/1200",
      label: "Falls",
      link: "#",
    },
    {
      image: "https://picsum.photos/id/1043/900/1200",
      label: "Harbour",
      link: "#",
    },
    {
      image: "https://picsum.photos/id/1044/900/1200",
      label: "Skyline",
      link: "#",
    },
  ];

  return (
    <motion.div
      variants={variants}
      className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden bg-white border border-slate-200/80 rounded-3xl p-10 sm:p-8 shadow-xl shadow-slate-200/50"
    >
      <div className="absolute top-0 inset-x-0">
        <img
          src={Pattern1}
          alt="Pattern 1"
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          <h4 className="text-xl font-bold lg:mt-10 text-slate-900">
            Key Accomplishments & Vision
          </h4>
        </div>

        <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
          Highlighting the key initiatives and ongoing municipal projects led
          under the administration of Mayor Christopher V. Jacinto.
        </p>

        {/* Achievements List */}
      </div>

      {/* Circular / Custom Gallery Component Container */}
      <div className="w-full mt-auto rounded-2xl  bg-slate-900 p-4 sm:p-6 text-white overflow-hidden relative min-h-55 flex items-center justify-center">
        <div className="w-full h-full z-10">
          <p className="text-xs  font-bold uppercase tracking-wider text-slate-900 mb-2 text-center">
            Project Gallery
          </p>

          <AccordionGallery
            items={items}
            defaultIndex={2}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#ffffff"
            overlayColor="#00000"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.5}
            tilt={8}
            stagger={0.06}
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
          />
        </div>
      </div>
    </motion.div>
  );
}
