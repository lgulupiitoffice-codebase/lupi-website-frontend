import { useState } from "react";
import {
  ArrowRight,
  CalendarIcon,
  FileText,
  Pin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import { type Variants, motion, AnimatePresence } from "framer-motion";

type AnnouncementCardProps = {
  variants?: Variants;
  setSelectedDate: () => void;
  image?: string; // Kept for backward compatibility
  images?: string[]; // Array of image URLs for gallery support
  title: string;
  urgent: boolean;
  tag: string;
  isPinned: boolean;
  dateDisplay: string;
  desc: string;
  pinnedNote?: string;
};

export default function AnnouncementCard({
  variants,
  setSelectedDate,
  image,
  images = [],
  title,
  urgent,
  tag,
  isPinned,
  dateDisplay,
  desc,
  pinnedNote,
}: AnnouncementCardProps) {
  // Normalize images into a single unified array
  const imageList = images.length > 0 ? images : image ? [image] : [];
  const primaryImage = imageList[0] || "/placeholder.jpg";
  const hasMultipleImages = imageList.length > 1;

  const [isImageOpen, setIsImageOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevents triggering parent card onClick
    setActiveImageIdx(0);
    setIsImageOpen(true);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev + 1) % imageList.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIdx(
      (prev) => (prev - 1 + imageList.length) % imageList.length,
    );
  };

  return (
    <>
      {/* Main Announcement Card */}
      <motion.div
        variants={variants}
        whileHover={{ y: -6 }}
        onClick={setSelectedDate}
        className="group relative flex flex-col justify-between min-h-95 sm:h-full rounded-3xl bg-white shadow-lg shadow-slate-200/50 border border-slate-200/80 hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        {/* Image Header */}
        <div
          onClick={handleImageClick}
          className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100 shrink-0 group/img"
        >
          <img
            src={primaryImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

          {/* Hover Zoom Indicator */}
          <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-lg">
              <Maximize2 className="w-5 h-5" />
            </span>
          </div>

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shadow-2xs backdrop-blur-md ${
                urgent
                  ? "bg-rose-500/90 text-white border-rose-400"
                  : "bg-emerald-600/90 text-white border-emerald-400"
              }`}
            >
              {tag}
            </span>

            <div className="flex items-center gap-1.5">
              {/* Multiple Images Indicator Badge */}
              {hasMultipleImages && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-white border border-white/20 backdrop-blur-md shadow-xs">
                  <Images className="w-3 h-3 text-emerald-400" />
                  <span>+{imageList.length - 1}</span>
                </span>
              )}

              {isPinned && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/90 text-white shadow-xs backdrop-blur-md">
                  <Pin className="w-3 h-3 fill-white" />
                  Pinned
                </span>
              )}
            </div>
          </div>

          {/* Date Badge on Image */}
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[11px] font-semibold text-white/90 pointer-events-none">
            <CalendarIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>{dateDisplay}</span>
          </div>
        </div>

        {/* Card Content Section */}
        <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
          <div className="space-y-2">
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug line-clamp-2">
              {title}
            </h4>

            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {desc}
            </p>

            {/* Pinned Note Callout Box */}
            {pinnedNote && (
              <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-1.5 text-[10px] sm:text-[11px] text-amber-900">
                <FileText className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <p className="line-clamp-2 font-medium">{pinnedNote}</p>
              </div>
            )}
          </div>

          {/* Card Footer Action */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600 group-hover:text-emerald-700">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Image Lightbox Modal */}
      <AnimatePresence>
        {isImageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsImageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] w-full flex flex-col items-center justify-center rounded-2xl bg-transparent cursor-default select-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsImageOpen(false)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Lightbox Navigation Buttons */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Display Current Image */}
              <div className="relative max-w-full max-h-[75vh] flex items-center justify-center">
                <img
                  src={imageList[activeImageIdx]}
                  alt={`${title} - image ${activeImageIdx + 1}`}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Footer Info & Image Thumbnails Carousel */}
              <div className="mt-4 flex flex-col items-center gap-2 text-center w-full max-w-xl">
                <p className="text-xs sm:text-sm font-medium text-slate-200 line-clamp-1">
                  {title}
                </p>

                {/* Multiple Images Thumbnail Indicator Bar */}
                {hasMultipleImages && (
                  <div className="flex items-center gap-2 mt-1 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md">
                    <span className="text-[11px] font-semibold text-slate-300 mr-1">
                      {activeImageIdx + 1} / {imageList.length}
                    </span>
                    <div className="flex items-center gap-1.5 overflow-x-auto max-w-xs px-1">
                      {imageList.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIdx(idx)}
                          className={`relative h-7 w-10 rounded-md overflow-hidden border transition-all cursor-pointer ${
                            activeImageIdx === idx
                              ? "border-emerald-400 scale-110 shadow-md"
                              : "border-transparent opacity-50 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
