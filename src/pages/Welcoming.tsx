import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Mayor from "@/assets/welcome-mayor.jpg";
import TypewriterText from "../components/TypeWriter";
import Logo from "@/assets/lgulogo.png";
import Voice from "@/assets/voice/welcome.wav";
import Background from "@/assets/back.jpg";

import { FaFacebook } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import SplashScreen from "@/components/SplashScreen/SplashScreen";
import toast from "react-hot-toast";
import { trackVisitor } from "@/axios/visitor/visitor-api";

interface WelcomingProps {
  onClose?: () => void;
}

export default function Welcoming({ onClose }: WelcomingProps) {
  const [isVisible, setIsVisible] = useState(true);
  const voice = new Audio(Voice);
  const navigate = useNavigate();

  const playVoice = () => {
    voice.play();
  };

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
    navigate("/home");
  };

  const message =
    "Dagos sa banwaan kan Lupi! Discover our services, stories, events and programs. All created to serve our community.";
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      playVoice();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  const handleCountVisitor = async () => {
    try {
      await trackVisitor();
      handleClose();
    } catch (error) {
      console.error("Failed to track visitor:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to track visitor.",
      );
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          style={{ backgroundImage: `url(${Background})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center bg-cover bg-center justify-center overflow-hidden backdrop-blur-md p-4 sm:p-6 md:p-8"
        >
          <div className="inset-0 bg-slate-950/60 absolute"></div>

          {/* Main Card Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.1,
            }}
            className="relative w-full z-30 max-w-2xl lg:max-w-3xl bg-slate-950/70 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-2xl shadow-emerald-950/30 overflow-hidden flex flex-col md:flex-row items-center p-6 sm:p-8 md:p-10 gap-6"
          >
            {/* Decorative Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Left / Top Info Content */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-5 z-10">
              {/* Header / Logo Section */}
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <img
                  src={Logo}
                  alt="Municipality of Lupi Logo"
                  className="h-12 sm:h-14 w-auto object-contain filter  drop-shadow-md"
                />

                <div className="flex flex-col text-left">
                  <span className="text-base sm:text-lg font-black tracking-wider bg-linear-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent uppercase">
                    Municipality of Lupi
                  </span>
                  <span className="text-xs font-semibold text-emerald-400/90 tracking-widest uppercase">
                    Camarines Sur
                  </span>
                </div>
              </motion.div>

              {/* Message with Typewriter Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="w-full text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed bg-slate-800/40 border border-slate-700/40 p-4 rounded-xl backdrop-blur-sm"
              >
                <TypewriterText
                  text={message}
                  className="text-justify text-slate-200 font-normal"
                />
              </motion.div>

              {/* Mayor Title & Info */}
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-1"
              >
                <h1 className="font-bold text-slate-100 text-sm sm:text-base tracking-wide">
                  HON. CHRISTOPHER "TOPI" VELARDE JACINTO
                </h1>
                <p className="text-xs sm:text-sm font-medium text-emerald-400">
                  Municipal Mayor
                </p>
              </motion.div>

              {/* Action Button */}
              <motion.button
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCountVisitor}
                className="mt-2 px-6 py-2.5 rounded-full bg-linear-to-r from-emerald-500 to-teal-600 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 cursor-pointer border border-emerald-400/30"
              >
                Explore Lupi Website &rarr;
              </motion.button>
              {/* Action Button */}
            </div>

            {/* Right / Mayor Image Section */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative shrink-0 w-44 sm:w-52 md:w-64 lg:w-72 mt-2 md:mt-0 flex flex-col justify-center items-center"
            >
              {/* Subtle aura glow behind Mayor photo */}
              <div className="absolute bottom-0 w-full h-3/4 bg-linear-to-t from-emerald-500/20 to-transparent rounded-full blur-xl -z-10" />

              <img
                src={Mayor}
                alt="Mayor Cristhoper Jacinto"
                className="w-full h-auto object-contain rounded-full filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-500"
              />
              <motion.a
                href="https://www.facebook.com/profile.php?id=100063643063038"
                target="_black"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 rounded-full flex items-center justify-center gap-1  text-white font-semibold text-xs sm:text-sm hover:text-shadow-emerald-500/40 transition-all hover:text-emerald-500 duration-300 cursor-pointer"
              >
                <FaFacebook />
                Follow Mayor Topi Jacinto
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
