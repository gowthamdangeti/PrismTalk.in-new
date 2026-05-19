import { Sidebar } from "@/components/layout/Sidebar";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { BottomNav } from "@/components/layout/BottomNav";
import CursorGlow from "@/components/ui/CursorGlow";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row transition-colors duration-500" style={{ background: "var(--background)" }}>
      <CursorGlow />
      <Sidebar />
      <div className="flex-1 lg:ml-[280px] transition-all duration-300 px-4 sm:px-6 lg:px-8 py-6 pb-32 lg:pb-6 overflow-x-hidden">
        <div className="flex flex-col h-full">
          <div className="relative z-40">
            <TopNavbar />
          </div>
          <main className="flex-1 mt-6 overflow-y-auto overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
