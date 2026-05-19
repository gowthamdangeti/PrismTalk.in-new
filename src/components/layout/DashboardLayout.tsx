import { Sidebar } from "@/components/layout/Sidebar";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row transition-colors duration-500" style={{ background: "var(--background)" }}>
      <Sidebar />
      <div className="flex-1 lg:ml-[264px] transition-all duration-300 px-4 sm:px-6 lg:px-8 py-6 pb-32 lg:pb-6">
        <div className="flex flex-col h-full">
          <TopNavbar />
          <main className="flex-1 mt-4">
            <Outlet />
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
