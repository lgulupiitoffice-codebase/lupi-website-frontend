import {Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
export default function BackHomeButton(){
    return(
         <Link to="/home" className="absolute top-10 left-10 flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
    );
}