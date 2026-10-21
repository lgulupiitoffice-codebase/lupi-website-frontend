import Home from "@/pages/public/Home/Home";
import Tourism from "./public/Tourism/Tourism2";
import PublicFigure from "./public/PublicFigure/PublicFigure";
import Weather from "./public/Weather/Weather";

export default function LupiWebsite() {

  
  return (
    <div className="w-screen">
      <Home />
      <PublicFigure />
      <Tourism />
      <Weather/>
    </div>
  );
}
