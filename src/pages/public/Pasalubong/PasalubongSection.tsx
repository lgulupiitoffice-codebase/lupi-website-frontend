import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils,
  MapPin,
  Sparkles,
  ShoppingBag,
  Search,
  ChevronRight,
  X,
  Share2,
  Check,
  Heart,
  Store,
  Info,
} from "lucide-react";

interface DelicacyItem {
  id: string;
  name: string;
  tagline: string;
  category:
    | "Pili Sweets"
    | "Bicolano Classics"
    | "Native Cakes"
    | "Crafts & Spices";
  origin: string; // e.g. Barangay / Local Market
  priceRange: string;
  image: string;
  isMustTry?: boolean;
  description: string[];
  ingredients: string[];
  whereToBuy: string;
}

const DELICACIES: DelicacyItem[] = [
  {
    id: "1",
    name: "Crispy Sugar Glazed Pili Nuts",
    tagline: "The golden pride of Bicol's volcanic soils",
    category: "Pili Sweets",
    origin: "Brgy. Poblacion, Lupi",
    priceRange: "₱150 - ₱350 / jar",
    image:
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800",
    isMustTry: true,
    description: [
      "Handpicked from local Pili trees harvested around Lupi's lush hills, these kernels are carefully roasted and coated in a delicate layer of caramelized sugar.",
      "Known for their distinct buttery texture and smooth crunch, Pili nuts are Bicol's premier souvenir for travelers passing through Camarines Sur.",
    ],
    ingredients: ["Pili Nuts", "Cane Sugar", "Melted Butter", "Sea Salt"],
    whereToBuy: "Lupi Central Public Market & Highway Pasalubong Stalls",
  },
  {
    id: "2",
    name: "Authentic Lupi Pinangat",
    tagline: "Grown-in-Lupi gabi leaves wrapped in rich gata",
    category: "Bicolano Classics",
    origin: "Brgy. San Fernando, Lupi",
    priceRange: "₱45 - ₱60 / pack",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    isMustTry: true,
    description: [
      "A classic Bicolano dish made from fresh taro (gabi) leaves tied tightly and slow-cooked in thick coconut cream, ground pork, and fresh sili (chili).",
      "Packaged in frozen or vacuum-sealed pouches, making it easy to carry home and steam for lunch or dinner.",
    ],
    ingredients: [
      "Taro Leaves",
      "Coconut Cream (Gata)",
      "Chili Peppers",
      "Pork / Seafood",
      "Ginger",
    ],
    whereToBuy: "San Fernando Highway Food Hub",
  },
  {
    id: "3",
    name: "Special Mazapan de Pili",
    tagline: "Melt-in-your-mouth sweet pili marzipan bars",
    category: "Pili Sweets",
    origin: "Brgy. Sooc, Lupi",
    priceRange: "₱120 - ₱220 / box",
    image:
      "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=800",
    description: [
      "Rich, condensed milk and finely ground Pili nut paste baked to soft perfection. Each bar offers a luxurious, creamy sweetness that pairs perfectly with afternoon coffee.",
      "A favorite homecoming gift (pasalubong) for balikbayans and visiting tourists.",
    ],
    ingredients: [
      "Ground Pili Nuts",
      "Condensed Milk",
      "Egg Yolks",
      "Vanilla Extract",
    ],
    whereToBuy: "Lupi Town Center Souvenir Shops",
  },
  {
    id: "4",
    name: "Sticky Biko with Latik",
    tagline: "Traditional Bicolano glutinous rice cake",
    category: "Native Cakes",
    origin: "Brgy. Bel-Cruz, Lupi",
    priceRange: "₱100 - ₱200 / bilao",
    image:
      "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&q=80&w=800",
    description: [
      "Made from locally harvested sweet sticky rice cooked with coconut milk and dark brown sugar, topped with crispy coconut curd (latik).",
      "Freshly prepared daily by Lupi women's agricultural cooperatives.",
    ],
    ingredients: ["Glutinous Rice", "Coconut Milk", "Muscovado Sugar", "Latik"],
    whereToBuy: "Bel-Cruz Morning Market Stalls",
  },
  {
    id: "5",
    name: "Pure Bicolano Chili Paste & Oil",
    tagline: "Fiery labuyo heat infused with garlic",
    category: "Crafts & Spices",
    origin: "Brgy. Colacling, Lupi",
    priceRange: "₱80 - ₱150 / bottle",
    image:
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=800",
    description: [
      "Handcrafted using 100% native Sili Labuyo grown in local barangay farms. Blended with toasted garlic and vegetable oil to elevate any dish with authentic Bicolano heat.",
    ],
    ingredients: [
      "Native Sili Labuyo",
      "Toasted Garlic",
      "Vegetable Oil",
      "Natural Preservatives",
    ],
    whereToBuy: "Colacling Travelers Stopover",
  },
];

const CATEGORIES = [
  "All",
  "Pili Sweets",
  "Bicolano Classics",
  "Native Cakes",
  "Crafts & Spices",
];

export default function PasalubongSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<DelicacyItem | null>(null);
  const [copied, setCopied] = useState(false);

  // Lock body scroll on modal view
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedItem]);

  // Close modal on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const filteredItems = DELICACIES.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50/40 min-h-screen font-sans relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-amber-200/60 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300/60 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Utensils className="w-3.5 h-3.5 text-amber-700" />
              <span>Taste of Lupi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Delicacies & Pasalubong
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Take home authentic Bicolano flavors! Explore famous Pili treats,
              rich gata dishes, and local handicrafts prepared with love by Lupi
              artisans.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search delicacies or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-amber-200/80 bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-xs sm:text-sm text-slate-800 outline-none transition-all shadow-2xs"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                  : "bg-white text-slate-700 hover:bg-amber-100/50 border border-amber-200/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Delicacies Grid */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-amber-100/80 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Thumbnail Image */}
                  <div
                    onClick={() => setSelectedItem(item)}
                    className="relative h-52 w-full overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Must Try Badge */}
                    {item.isMustTry && (
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-white text-xs font-bold shadow-md">
                          <Sparkles className="w-3.5 h-3.5 fill-white" /> Must
                          Try
                        </span>
                      </div>
                    )}

                    {/* Price Tag */}
                    <div className="absolute bottom-3 right-3">
                      <span className="px-3 py-1 rounded-lg bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                        {item.priceRange}
                      </span>
                    </div>
                  </div>

                  {/* Details Container */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-amber-600" />
                        <span>{item.origin}</span>
                      </div>

                      <h3
                        onClick={() => setSelectedItem(item)}
                        className="text-lg font-bold text-slate-900 leading-snug group-hover:text-amber-600 transition-colors cursor-pointer"
                      >
                        {item.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {item.tagline}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 transition-colors cursor-pointer"
                      >
                        <span>View Details & Shops</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setSelectedItem(item)}
                        title="Quick Info"
                        className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-colors cursor-pointer"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            /* Empty Search State */
            <div className="text-center py-16 bg-white rounded-3xl border border-amber-200/60 p-8 space-y-3">
              <ShoppingBag className="w-10 h-10 text-amber-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">
                No delicacies found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for another term like "pili", "pinangat", or
                filter by category.
              </p>
            </div>
          )}
        </AnimatePresence>

        {/* MODAL POPUP FOR DELICACY DETAILS */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col border border-amber-100"
              >
                {/* Header Image */}
                <div className="relative h-60 sm:h-72 w-full shrink-0 bg-slate-900">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Close Floating Button */}
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all cursor-pointer border border-white/20 shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Badges & Meta Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                    <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-bold shadow-xs">
                      {selectedItem.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-amber-200 font-medium bg-slate-900/60 px-3 py-1 rounded-lg border border-white/10 backdrop-blur-xs">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />{" "}
                      {selectedItem.origin}
                    </span>
                  </div>
                </div>

                {/* Modal Body Scroll Area */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  {/* Title & Tagline */}
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                      {selectedItem.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-800 font-semibold mt-1">
                      "{selectedItem.tagline}"
                    </p>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedItem.description.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Ingredients Checklist */}
                  <div className="bg-amber-50/60 border border-amber-200/60 rounded-2xl p-4 space-y-2">
                    <span className="text-xs font-bold text-amber-900 uppercase tracking-wider block">
                      Key Ingredients
                    </span>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedItem.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-slate-800 text-xs font-medium"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Where to Buy Box */}
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-900 text-white">
                    <Store className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 text-xs">
                      <span className="font-bold text-amber-300 block uppercase tracking-wider">
                        Where to Find in Lupi
                      </span>
                      <p className="text-slate-300">
                        {selectedItem.whereToBuy}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4 shrink-0">
                  <button
                    onClick={handleShare}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-2xs"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" />
                        <span>Share Delicacy</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
