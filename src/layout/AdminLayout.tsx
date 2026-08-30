import Sidebar from "@/components/Sidebar/Sidebar";
import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <div className="flex w-screen">
      <Sidebar />
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
}
