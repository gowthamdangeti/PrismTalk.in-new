import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "@/pages/landing/LandingPage";
import LoginPage from "@/pages/auth/LoginPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import MockInterviewPage from "@/pages/dashboard/MockInterviewPage";
import GDSimulatorPage from "@/pages/dashboard/GDSimulatorPage";
import ReplayCoachPage from "@/pages/dashboard/ReplayCoachPage";
import DailyChallengePage from "@/pages/dashboard/DailyChallengePage";
import PlacementReadinessPage from "@/pages/dashboard/PlacementReadinessPage";
import SettingsPage from "@/pages/dashboard/SettingsPage";
import DashboardLayout from "@/components/layout/DashboardLayout";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Pages */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="mock-interview" element={<MockInterviewPage />} />
          <Route path="gd-simulator" element={<GDSimulatorPage />} />
          <Route path="replay-coach" element={<ReplayCoachPage />} />
          <Route path="daily-challenge" element={<DailyChallengePage />} />
          <Route path="placement-score" element={<PlacementReadinessPage />} />
          <Route path="analytics" element={<DashboardPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
