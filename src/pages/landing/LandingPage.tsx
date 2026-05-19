import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { InterviewModes } from "@/components/landing/InterviewModes";
import { VoiceAnalytics } from "@/components/landing/VoiceAnalytics";
import { PressureSimulation } from "@/components/landing/PressureSimulation";
import { AdaptiveMemory } from "@/components/landing/AdaptiveMemory";
import { RealisticEnvironment } from "@/components/landing/RealisticEnvironment";
import { DebateArena } from "@/components/landing/DebateArena";
import { StatsSection } from "@/components/landing/StatsSection";
import { CTASection } from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <InterviewModes />
        <VoiceAnalytics />
        <PressureSimulation />
        <AdaptiveMemory />
        <DebateArena />
        <RealisticEnvironment />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
