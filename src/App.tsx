import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthProvider";
import LandingPage from "@/pages/landing/LandingPage";
import LoginPage from "@/pages/auth/LoginPage";
import AuthCallbackPage from "@/pages/auth/AuthCallbackPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import MockInterviewPage from "@/pages/dashboard/MockInterviewPage";
import GDSimulatorPage from "@/pages/dashboard/GDSimulatorPage";
import DailyChallengePage from "@/pages/dashboard/DailyChallengePage";
import PlacementReadinessPage from "@/pages/dashboard/PlacementReadinessPage";
import SettingsPage from "@/pages/dashboard/SettingsPage";
import PressureModePage from "@/pages/dashboard/PressureModePage";
import ToxicInterviewerPage from "@/pages/dashboard/ToxicInterviewerPage";
import ChaosModePage from "@/pages/dashboard/ChaosModePage";
import DebateDuelPage from "@/pages/dashboard/DebateDuelPage";
import MemoryEnginePage from "@/pages/dashboard/MemoryEnginePage";
import ConfidenceTrackerPage from "@/pages/dashboard/ConfidenceTrackerPage";
import VoiceAnalyticsPage from "@/pages/dashboard/VoiceAnalyticsPage";
import DailyBossPage from "@/pages/dashboard/DailyBossPage";
import BattleModePage from "@/pages/dashboard/BattleModePage";
import TrapQuestionsPage from "@/pages/dashboard/TrapQuestionsPage";
import SilenceDetectorPage from "@/pages/dashboard/SilenceDetectorPage";
import PersonalitySwitcherPage from "@/pages/dashboard/PersonalitySwitcherPage";
import CompanyModesPage from "@/pages/dashboard/CompanyModesPage";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import PublicRoute from "@/components/layout/PublicRoute";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes - redirect to dashboard if already authenticated */}
          <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />

          {/* OAuth callback handler */}
          <Route path="/auth/callback" element={<AuthCallbackPage />} />

          {/* Protected dashboard routes */}
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="mock-interview" element={<MockInterviewPage />} />
            <Route path="gd-simulator" element={<GDSimulatorPage />} />
            <Route path="daily-challenge" element={<DailyChallengePage />} />
            <Route path="placement-score" element={<PlacementReadinessPage />} />
            <Route path="analytics" element={<VoiceAnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />

            {/* AI Features */}
            <Route path="pressure-mode" element={<PressureModePage />} />
            <Route path="toxic-interviewer" element={<ToxicInterviewerPage />} />
            <Route path="chaos-mode" element={<ChaosModePage />} />
            <Route path="debate-duel" element={<DebateDuelPage />} />
            <Route path="memory-engine" element={<MemoryEnginePage />} />
            <Route path="confidence-tracker" element={<ConfidenceTrackerPage />} />
            <Route path="daily-boss" element={<DailyBossPage />} />
            <Route path="battle-mode" element={<BattleModePage />} />
            <Route path="trap-questions" element={<TrapQuestionsPage />} />
            <Route path="silence-detector" element={<SilenceDetectorPage />} />
            <Route path="personality-switcher" element={<PersonalitySwitcherPage />} />
            <Route path="company-modes" element={<CompanyModesPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
