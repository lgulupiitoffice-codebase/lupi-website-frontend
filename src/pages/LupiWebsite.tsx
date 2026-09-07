import Home from "@/pages/public/Home/Home";
import { useEffect, useState } from "react";
import SplashScreen from "@/components/SplashScreen/SplashScreen";
import Tourism from "./public/Tourism/Tourism2";
import Weather from "./public/Weather/Weather";
import PublicFigure from "./public/PublicFigure/PublicFigure";
import NewsSection from "./public/News/NewsSection";
import PasalubongSection from "./public/Pasalubong/PasalubongSection";

export default function LupiWebsite() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }
  return (
    <div className="w-screen">
      <Home />
      <PublicFigure />
      <Tourism />
      <NewsSection />
      <PasalubongSection />
      <Weather />
    </div>
  );
}
