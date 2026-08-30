import Sidebar from "@/pages/admin/components/Sidebar";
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
