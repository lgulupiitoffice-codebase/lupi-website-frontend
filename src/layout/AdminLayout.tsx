import Sidebar from "@/pages/admin/components/Sidebar";
import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <>
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
