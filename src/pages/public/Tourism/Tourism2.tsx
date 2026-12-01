import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navigation,
  Compass,
  Clock,
  Car,
  X,
  Phone,
  ZoomIn,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import Pattern from "@/assets/pattern/intersecting-waves-split-white.svg";
import AccordionGallery from "@/components/Gallery/AccordionGallery";
import { BsCash } from "react-icons/bs";
import {
  fetchFreshTourism,
  getCachedTourism,
  isTourismCacheStale,
  type Tourism,
} from "@/axios/tourism/tourism-api";
import toast from "react-hot-toast";

// Helper para hindi mag-break kahit magkaiba ang property naming sa Tourism API type
type TourismRecord = Tourism & {
  id?: string | number;
  _id?: string | number;
  name?: string;
  title?: string;
  category?: string;
  tagline?: string;
  description?: string;
  distance?: string;
  travelTime?: string;
  travel_time?: string;
  contactPerson?: string;
  contact_person?: string;
  phone?: string;
  contactNumber?: string;
  cost?: string | number;
  imageUrl?: string;
  image_url?: string;
  image?: string;
  routeInstructions?: string[] | string;
  route_instructions?: string[] | string;
};

function getSpotImage(spot: TourismRecord): string {
  return spot.imageUrl || spot.image_url || spot.image || "";
}

function getSpotName(spot: TourismRecord): string {
  return spot.name || spot.title || "Tourist Spot";
}

function getSpotTravelTime(spot: TourismRecord): string {
  return spot.travelTime || spot.travel_time || "N/A";
}

function getSpotContactPerson(spot: TourismRecord): string {
  return spot.contactPerson || spot.contact_person || "N/A";
}

function getSpotPhone(spot: TourismRecord): string {
  return spot.phone || spot.contactNumber || "N/A";
}

function getSpotCost(spot: TourismRecord): string {
  if (spot.cost === "0") return "Free";
  if (!spot.cost) return "Free";
  return String(spot.cost);
}

function getSpotRoutes(spot: TourismRecord): string[] {
  const raw = spot.routeInstructions ?? spot.route_instructions;
  if (Array.isArray(raw)) return raw;
  const rawString: unknown = raw;
  if (typeof rawString === "string" && rawString.trim().length > 0) {
    return rawString
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

export default function TourismSection() {
  const [spots, setSpots] = useState<TourismRecord[]>([]);
  const [selectedMapSpot, setSelectedMapSpot] = useState<TourismRecord | null>(
    null,
  );
  const [isPaused, setIsPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const animate = useInOutAnimation();

  useEffect(() => {
    let isMounted = true;

    const loadTourism = async () => {
      const cachedTourism = getCachedTourism() as TourismRecord[] | null;

      try {
        // 1. Read cache first
        if (cachedTourism && isMounted) {
          setSpots(cachedTourism);
          setLoading(false);
        } else if (isMounted) {
          setLoading(true);
        }

        // 2. Check if revalidation is needed
        const shouldRevalidate = !cachedTourism || isTourismCacheStale();
        if (!shouldRevalidate) {
          if (isMounted) setLoading(false);
          return;
        }

        // 3. Revalidate from backend
        const response = await fetchFreshTourism();
        if (!isMounted) return;

        const freshList = Array.isArray(response?.data)
          ? (response.data as TourismRecord[])
          : Array.isArray(response)
            ? (response as TourismRecord[])
            : [];

        setSpots((currentTourism) => {
          const currentData = JSON.stringify(currentTourism);
          const freshData = JSON.stringify(freshList);
          return currentData === freshData ? currentTourism : freshList;
        });
      } catch (error) {
        console.error("Failed to load tourism data:", error);
        if (!cachedTourism && isMounted) {
          toast.error("Failed to load tourist spots.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadTourism();

    return () => {
      isMounted = false;
    };
  }, []);

  // Optional auto-swap para sa gallery order
  useEffect(() => {
    if (isPaused || selectedMapSpot || loading || spots.length <= 1) return;

    const interval = setInterval(() => {
      setSpots((prev) => {
        if (prev.length <= 1) return prev;
        const [front, ...rest] = prev;
        return [...rest, front];
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused, selectedMapSpot, loading, spots.length]);

  const activeBackgroundImage = useMemo(() => {
    const firstWithImage = spots.find((spot) => Boolean(getSpotImage(spot)));
    return firstWithImage ? getSpotImage(firstWithImage) : "";
  }, [spots]);

  const galleryItems = useMemo(
    () =>
      spots.map((spot) => ({
        image: getSpotImage(spot),
        label: getSpotName(spot),
        link: "#",
        onClick: () => {
          setIsPaused(true);
          setSelectedMapSpot(spot);
        },
      })),
    [spots],
  );

  const closeModal = () => {
    setSelectedMapSpot(null);
    setIsPaused(false);
  };

  const selectedImage = selectedMapSpot ? getSpotImage(selectedMapSpot) : "";
  const selectedRoutes = selectedMapSpot ? getSpotRoutes(selectedMapSpot) : [];

  return (
    <motion.section
      id="tourism"
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 lg:py-40 py-20 text-slate-100 flex flex-col justify-center"
    >
      <div className="absolute inset-x-0 top-0 z-10">
        <img src={Pattern} className="object-cover" alt="" />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10">
        <img src={Pattern} className="object-cover -scale-y-100" alt="" />
      </div>

      {/* ================= 1. DYNAMIC BACKGROUND ================= */}
      <AnimatePresence mode="popLayout">
        {activeBackgroundImage && (
          <motion.div
            key={activeBackgroundImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.8, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ backgroundImage: `url("${activeBackgroundImage}")` }}
            className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none filter blur-[1px]"
          />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 z-0 bg-linear-to-b from-slate-950/90 via-slate-950/40 to-slate-950/90 pointer-events-none" />

      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-10 left-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-[100px] pointer-events-none z-0"
      />

      {/* ================= 2. MAIN CONTENT CONTAINER ================= */}
      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.25 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
      >
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            variants={animate.itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-slate-950/80 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md mb-4 shadow-lg"
          >
            <Compass className="h-4 w-4 animate-spin text-emerald-400" />
            <span>Discover Lupi, Camarines Sur</span>
          </motion.div>

          <motion.h2
            variants={animate.itemVariants}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-white drop-shadow-md"
          >
            Explore Our{" "}
            <span className="bg-linear-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              Tourist Destinations
            </span>
          </motion.h2>

          <motion.p
            variants={animate.itemVariants}
            className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg drop-shadow-sm font-medium bg-slate-950/40 py-1 px-4 rounded-full backdrop-blur-sm border border-white/5"
          >
            Click on any tourist spot to view detailed information and launch
            interactive route directions via Google Maps.
          </motion.p>
        </div>

        {/* Gallery States */}
        {loading && spots.length === 0 ? (
          <div className="h-115 w-full rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse flex items-center justify-center text-slate-400 text-sm">
            Loading tourist destinations...
          </div>
        ) : spots.length === 0 ? (
          <div className="h-75 w-full rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 text-sm">
            No tourist spots available right now.
          </div>
        ) : (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="cursor-pointer"
          >
            <AccordionGallery
              items={galleryItems}
              defaultIndex={0}
              expandRatio={0.52}
              trigger="hover"
              accentColor="#ffffff"
              overlayColor="#060010"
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
        )}
      </motion.div>

      {/* ================= 3. SPOT DETAILS MODAL ================= */}
      <AnimatePresence>
        {selectedMapSpot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-slate-300 hover:text-white backdrop-blur-xs transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Spot Image Column */}
              <div
                onClick={() => selectedImage && setLightboxImage(selectedImage)}
                className="relative w-full md:w-2/5 h-56 md:h-auto shrink-0 bg-slate-950 cursor-pointer group overflow-hidden"
              >
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={getSpotName(selectedMapSpot)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                    No image available
                  </div>
                )}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

                {selectedImage && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                    <span className="flex items-center gap-1.5 bg-slate-900/90 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                      <ZoomIn className="w-4 h-4" /> Preview Image
                    </span>
                  </div>
                )}

                {selectedMapSpot.category && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/90 text-slate-950 backdrop-blur-md">
                      {selectedMapSpot.category}
                    </span>
                  </div>
                )}
              </div>

              {/* Spot Info Column */}
              <div className="flex-1 p-6 sm:p-8 space-y-5 overflow-y-auto">
                <div>
                  <h3 className="text-2xl font-bold text-white leading-snug pr-6">
                    {getSpotName(selectedMapSpot)}
                  </h3>
                  {selectedMapSpot.tagline && (
                    <p className="text-xs font-medium text-emerald-400 mt-1">
                      {selectedMapSpot.tagline}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2 bg-slate-800/60 rounded-xl px-3 py-2 border border-slate-700/50">
                    <Navigation className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{selectedMapSpot.distance || "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/60 rounded-xl px-3 py-2 border border-slate-700/50">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{getSpotTravelTime(selectedMapSpot)}</span>
                  </div>
                </div>

                {selectedMapSpot.description && (
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedMapSpot.description}
                  </p>
                )}

                {/* Cost */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <BsCash className="w-4 h-4 text-emerald-400" />
                    Cost
                  </h4>
                  <p className="text-xs text-slate-400">
                    {getSpotCost(selectedMapSpot)}
                  </p>
                </div>

                {/* Route Instructions */}
                {selectedRoutes.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-emerald-400" />
                      Driving Directions
                    </h4>
                    <ol className="space-y-1.5 text-xs text-slate-400 list-decimal list-inside">
                      {selectedRoutes.map((step, idx) => (
                        <li key={idx} className="leading-snug">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Contact Information */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    Contact Information
                  </h4>
                  <p className="text-xs text-slate-400">
                    Contact Person: {getSpotContactPerson(selectedMapSpot)}
                  </p>
                  <p className="text-xs text-slate-400">
                    Phone: {getSpotPhone(selectedMapSpot)}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 4. LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-60 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer z-10 border border-slate-700"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightboxImage}
              alt="Full View"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl border border-slate-800"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}