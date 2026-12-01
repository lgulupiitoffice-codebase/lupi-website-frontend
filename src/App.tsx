import { createBrowserRouter, RouterProvider } from "react-router";
import LupiWebsite from "./pages/LupiWebsite";
import ComingSoon from "./components/ComingSoon";
import RootLayout from "./layout/RootLayout";
import Officials from "./pages/public/Officials/Officials";
import Contact from "./pages/public/Contact/Contact";
import About from "./pages/public/About/About";
import SangguniangBayan from "./pages/public/SangguniangBayan/SangguniangBayan";
import PublicLayout from "./layout/PublicLayout";
import AuthLayout from "./layout/AuthLayout";
import LogIn from "./pages/Auth/LogInPage";
import Employees from "./pages/public/Employees/Employees";
import Projects from "./pages/public/Projects/Projects";
import Transparency from "./pages/public/Transparency/Transparency";
import JobSection from "./pages/public/Job/JobSection";
import Services from "./pages/public/Services/Services";
import Announcement from "./pages/public/Announcement/Announcement";
import Barangays from "./pages/public/Barangay/BarangayDirectory";
import Hotlines from "./pages/public/Hotlines/Hotlines";
import ForgotPasswordPage from "./pages/Auth/ForgotPasswordPage";
import NotFound from "./pages/public/NotFound";
import AdminLayout from "./layout/AdminLayout";
import DashboardPage from "./pages/admin/Dashboard/DashboardPage";
import { Toaster } from "react-hot-toast";
import AdminAnnouncement from "./pages/admin/Announcement/AdminAnnouncement";
import AdminProjects from "./pages/admin/Projects/AdminProjects";
import AdminBarangay from "./pages/admin/Barangay/AdminBarangay";
import AdminSanggunian from "./pages/admin/Sannggunian/AdminSanggunian";
import AdminEmployees from "./pages/admin/Employee/AdminEmployees";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import PublicRoute from "./components/Auth/PublicRoute";
import NewsSection from "./pages/public/News/NewsSection";
import AdminJobs from "./pages/admin/Jobs/AdminJobs";
import Media from "./pages/Media/Media";
import AdminReel from "./pages/admin/Reel/AdminReel";
import AdminNews from "./pages/admin/News/AdminNews";
import AdminService from "./pages/admin/Services/AdminService";
import Welcoming from "./pages/Welcoming";
import AdminDepartment from "./pages/admin/Department/AdminDepartment";
import AdminContact from "./pages/admin/Contact/AdminContact";
import AdminTourism from "./pages/admin/Tourism/AdminTourism";
import InfrastructureGallery from "./pages/public/MayorGallery/InfrastructureGallery";
import HealthGallery from "./pages/public/MayorGallery/HealthGallery";
import YouthGallery from "./pages/public/MayorGallery/YouthGallery";
import EnvironmentGallery from "./pages/public/MayorGallery/EnvironmentGallery";

function App() {
  const router = createBrowserRouter([
    {
      Component: RootLayout,
      children: [
        {
          Component: Welcoming,
          path: "/",
        },
        // public pages routing
        {
          Component: PublicRoute,
          children: [
            {
              Component: PublicLayout,
              children: [
                { path: "/home", Component: LupiWebsite },
                { path: "/events", Component: Announcement },
                { path: "/news", Component: NewsSection },
                { path: "/reels", Component: Media },
                { path: "/barangay", Component: Barangays },
                { path: "/sangguniangbayan", Component: SangguniangBayan },
                { path: "/officials", Component: Officials },
                { path: "/employees", Component: Employees },
                { path: "/projects", Component: Projects },
                { path: "/transparency", Component: Transparency },
                { path: "/jobs", Component: JobSection },
                { path: "/services", Component: Services },
                { path: "/about", Component: About },
                { path: "/hotlines", Component: Hotlines },
                { path: "/contact", Component: Contact },
                { path: "/infrastructure", Component: InfrastructureGallery },
                { path: "/health", Component: HealthGallery },
                { path: "/youth", Component: YouthGallery },
                { path: "/environment", Component: EnvironmentGallery },

              ],
            },
          ],
        },
        // auth pages routing
        {
          Component: PublicRoute,
          children: [
            {
              Component: AuthLayout,
              children: [
                { path: "/login", Component: LogIn },
                { path: "/forgot-password", Component: ForgotPasswordPage },
              ],
            },
          ],
        },
        {
          Component: ProtectedRoute,
          children: [
            {
              Component: AdminLayout,
              children: [
                {
                  path: "/admin-dashboard",
                  Component: DashboardPage,
                },
                {
                  path: "/admin-event",
                  Component: AdminAnnouncement,
                },
                {
                  path: "/admin-projects",
                  Component: AdminProjects,
                },
                {
                  path: "/admin-news",
                  Component: AdminNews,
                },
                {
                  path: "/admin-reel",
                  Component: AdminReel,
                },
                {
                  path: "/admin-service",
                  Component: AdminService,
                },
                {
                  path: "/admin-barangay",
                  Component: AdminBarangay,
                },
                {
                  path: "/admin-sanggunian",
                  Component: AdminSanggunian,
                },
                {
                  path: "/admin-employees",
                  Component: AdminEmployees,
                },
                {
                  path: "/admin-jobs",
                  Component: AdminJobs,
                },

                {
                  path: "/admin-departments",
                  Component: AdminDepartment,
                },
                {
                  path: "/admin-contacts",
                  Component: AdminContact,
                },
                {
                  path: "/admin-tourism",
                  Component: AdminTourism,
                },
              ],
            },
          ],
        },
        {
          path: "*",
          Component: NotFound,
        },
        {
          path: "/coming-soon",
          Component: ComingSoon,
        },
      ],
    },
  ]);

  return (
    <>
      <div>
        <RouterProvider router={router} />
      </div>
      <Toaster position="top-center" />
    </>
  );
}

export default App;
