import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { Navigation, Compass, Clock, Car, X, Phone, ZoomIn } from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";
import Pattern from "@/assets/pattern/intersecting-waves-split-white.svg";
import AccordionGallery from "@/components/Gallery/AccordionGallery";
import NapolidanResort from "@/assets/tourist-spot/napolidan-resort.webp";
import EcoPark from "@/assets/tourist-spot/Eco-central.png";
import LittleFalls from "@/assets/tourist-spot/cabutagan-littlefalls.png"
import LourdesMountainView from "@/assets/tourist-spot/lourdes.png"
import LupiPark from "@/assets/tourist-spot/lupi_park.jpg"

// Tourist Spot Data Model for Municipality of Lupi
export interface TouristSpot {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  distance: string;
  travelTime: string;
  contactPerson: string;
  phone: string;
  coordinates: { lat: number; lng: number };
  image: any;
  routeInstructions: string[];
}

const TOURIST_SPOTS: TouristSpot[] = [
   {
    id: "1",
    name: "Lupi Heroes' Park",
    category: "Picture-worthy",
    tagline: "Panoramic mountain vistas and sunset views",
    description:
      "A serene hilltop sanctuary featuring walking trails, picnic huts, and sweeping vistas overlooking the vast greenery of Camarines Sur.",
    distance: "6.8 km from Town Center",
    travelTime: "5 mins drive",
    contactPerson: "Justine Keith Llaneta",
    phone: "09383928292",
    coordinates: { lat: 13.7921, lng: 122.8984 },
    image: LupiPark,
    routeInstructions: [
      "Pag nasa Andaya highway, tumuloy lang sa Progresibong Lupi Arc",
      "Diritsohin ang daan at pag dating sa dalawang way, pumunta sa left way diritsong rail road",
      "Pag dating sa rail road, makikita Lupi Heroes' Park sa Left side",
    ],
  },
  {
    id: "2",
    name: "Lourdes Mountain View",
    category: "Sightseeing",
    tagline: "Panoramic mountain vistas and sunset views",
    description:
      "A serene hilltop sanctuary featuring walking trails, picnic huts, and sweeping vistas overlooking the vast greenery of Camarines Sur.",
    distance: "6.8 km from Town Center",
    travelTime: "15 min drive",
    contactPerson: "Mark Dela Cruz",
    phone: "09383928292",
    coordinates: { lat: 13.7921, lng: 122.8984 },
    image: LourdesMountainView,
    routeInstructions: [
      "Take the Southbound Provincial Road from Poblacion.",
      "Turn left at Barangay Colacling Intersection.",
      "Ascend the paved Ridge Access Road for 2.2 km to the summit parking lot.",
    ],
  },
  {
    id: "3",
    name: "Napolidan Eco Resort",
    category: "Resort",
    tagline: "Tranquil riverfront dining and bamboo raft cruises",
    description:
      "Immerse yourself in local culture with traditional river cruising, local seafood dining, and evening riverside illumination walks.",
    distance: "3.2 km from Town Center",
    travelTime: "8 min drive",
    contactPerson: "Mark Dela Cruz",
    phone: "09383928292",
    coordinates: { lat: 13.7715, lng: 122.9251 },
    image: NapolidanResort,
    routeInstructions: [
      "Head East towards the Municipal Plaza.",
      "Take Riverbank Avenue directly following the Bicol River tributary.",
      "Destination will be on the right past the old Heritage Bridge.",
    ],
  },
  {
    id: "4",
    name: "Lupi Central Eco-Park & Ridge",
    category: "Sightseeing",
    tagline: "Panoramic mountain vistas and sunset views",
    description:
      "A serene hilltop sanctuary featuring walking trails, picnic huts, and sweeping vistas overlooking the vast greenery of Camarines Sur.",
    distance: "6.8 km from Town Center",
    travelTime: "15 min drive",
    contactPerson: "Mark Dela Cruz",
    phone: "09383928292",
    coordinates: { lat: 13.7921, lng: 122.8984 },
    image: EcoPark,
    routeInstructions: [
      "Take the Southbound Provincial Road from Poblacion.",
      "Turn left at Barangay Colacling Intersection.",
      "Ascend the paved Ridge Access Road for 2.2 km to the summit parking lot.",
    ],
  },
  {
    id: "5",
    name: "Little Falls of Cabutagan",
    category: "Falls",
    tagline: "Panoramic mountain vistas and sunset views",
    description:
      "A serene hilltop sanctuary featuring walking trails, picnic huts, and sweeping vistas overlooking the vast greenery of Camarines Sur.",
    distance: "6.8 km from Town Center",
    travelTime: "15 min drive",
    contactPerson: "Mark Dela Cruz",
    phone: "09383928292",
    coordinates: { lat: 13.7921, lng: 122.8984 },
    image: LittleFalls,
    routeInstructions: [
      "Take the Southbound Provincial Road from Poblacion.",
      "Turn left at Barangay Colacling Intersection.",
      "Ascend the paved Ridge Access Road for 2.2 km to the summit parking lot.",
    ],
  },
];

export default function TourismSection() {
  const [spots, setSpots] = useState<TouristSpot[]>(TOURIST_SPOTS);
  const [selectedMapSpot, setSelectedMapSpot] = useState<TouristSpot | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  
  // Fullscreen Lightbox state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Framer Motion Drag Offsets for Front Card
  const dragX = useMotionValue(0);
  const animate = useInOutAnimation();

  // Handle Automatic Card Swap
  useEffect(() => {
    if (isPaused || selectedMapSpot) return;

    const interval = setInterval(() => {
      swapCard();
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused, selectedMapSpot]);

  const swapCard = () => {
    setSpots((prev) => {
      const newArr = [...prev];
      const front = newArr.shift();
      if (front) newArr.push(front);
      return newArr;
    });
    dragX.set(0);
  };

  const activeSpot = spots[0];

  // Map Accordion gallery items to TOURIST_SPOTS and add click hooks
  const items = TOURIST_SPOTS.map((spot) => ({
    image: spot.image,
    label: spot.name,
    link: "#",
    onClick: () => setSelectedMapSpot(spot),
  }));

  return (
    <motion.section
      id="tourism"
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 lg:py-40 py-20 text-slate-100 flex flex-col justify-center"
    >
      <div className="absolute inset-x-0 top-0 z-10">
        <img src={Pattern} className="object-cover" alt="" />
      </div>

      {/* ================= 1. CLEAR DYNAMIC BACKGROUND IMAGE ================= */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeSpot.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.8, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none filter blur-[1px]"
          style={{ backgroundImage: `url(${activeSpot.image})` }}
        />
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
        {/* Section Header */}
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

        {/* Accordion Gallery with Click Handlers */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="cursor-pointer"
        >
          <AccordionGallery
            items={items}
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
      </motion.div>

      {/* ================= 3. SPOT DETAILS & MAP DIRECTIONS MODAL ================= */}
      <AnimatePresence>
        {selectedMapSpot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMapSpot(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMapSpot(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-slate-300 hover:text-white backdrop-blur-xs transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Spot Image Header Column (Clickable to open Image Preview Lightbox) */}
              <div 
                onClick={() => setLightboxImage(selectedMapSpot.image)}
                className="relative w-full md:w-2/5 h-56 md:h-auto shrink-0 bg-slate-950 cursor-pointer group overflow-hidden"
              >
                <img
                  src={selectedMapSpot.image}
                  alt={selectedMapSpot.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                
                {/* Hover Zoom Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                  <span className="flex items-center gap-1.5 bg-slate-900/90 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                    <ZoomIn className="w-4 h-4" /> Preview Image
                  </span>
                </div>

                <div className="absolute top-4 left-4 z-10">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/90 text-slate-950 backdrop-blur-md">
                    {selectedMapSpot.category}
                  </span>
                </div>
              </div>

              {/* Spot Info & Navigation Details Column */}
              <div className="flex-1 p-6 sm:p-8 space-y-5 overflow-y-auto">
                <div>
                  <h3 className="text-2xl font-bold text-white leading-snug pr-6">
                    {selectedMapSpot.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald-400 mt-1">
                    {selectedMapSpot.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2 bg-slate-800/60 rounded-xl px-3 py-2 border border-slate-700/50">
                    <Navigation className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{selectedMapSpot.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/60 rounded-xl px-3 py-2 border border-slate-700/50">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{selectedMapSpot.travelTime}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedMapSpot.description}
                </p>

                {/* Route Instructions */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-emerald-400" />
                    Driving Directions
                  </h4>
                  <ol className="space-y-1.5 text-xs text-slate-400 list-decimal list-inside">
                    {selectedMapSpot.routeInstructions.map((step, idx) => (
                      <li key={idx} className="leading-snug">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Contact Information */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    Contact Information
                  </h4>
                  <p className="space-y-1.5 text-xs text-slate-400">
                    Contact Person: {" " + selectedMapSpot.contactPerson}
                  </p>
                  <p className="space-y-1.5 text-xs text-slate-400">
                    Phone: {" " + selectedMapSpot.phone}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 4. LIGHTBOX MODAL FOR FULL-SIZE IMAGE PREVIEW ================= */}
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