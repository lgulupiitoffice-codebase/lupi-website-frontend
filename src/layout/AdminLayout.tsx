import LogoutConfirmationModal from "@/components/CorfirmationModal/LogoutConfirmationModal";
import Sidebar from "@/components/Sidebar/Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { Outlet } from "react-router";

export default function AdminLayout() {
  const { logoutAll } = useAuth();
  const [ clickedLogout, setClickedLogout] = useState<boolean>(false);
const handleLogoutModal = () =>{
  setClickedLogout(!clickedLogout);
}
  

  
  return (
    <div className="flex w-screen">
      {clickedLogout && 
      <div className="inset-0 z-80 fixed bg-slate-950/40 flex items-center justify-center">
        <LogoutConfirmationModal close={handleLogoutModal} onLogout={logoutAll}/>
      </div> }
      <Sidebar openLogoutModal={handleLogoutModal} />
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
}
