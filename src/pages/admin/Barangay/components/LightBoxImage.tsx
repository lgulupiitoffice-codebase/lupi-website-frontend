import { motion } from "framer-motion";
import { X } from "lucide-react";

type LightBoxImageProps ={
    setLightboxImage : () => void;
    lightboxImage: string;

}
export default function LightBoxImage({setLightboxImage, lightboxImage} : LightBoxImageProps){
    return(
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={setLightboxImage}
            className="fixed inset-0 z-60 bg-slate/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={setLightboxImage}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightboxImage}
              alt="Full View"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
    )
}