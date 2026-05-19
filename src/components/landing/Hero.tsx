import { motion, useScroll, useTransform } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { LucideArrowRight, LucideMic, LucideUser, LucideBot, LucideCheckCircle, LucideSparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

const conversationMessages = [
  { role: "ai", message: "Tell me about yourself and your frontend experience." },
  { role: "user", message: "I'm a frontend developer with 3 years of experience building React applications. I recently worked on AI voice interfaces..." },
  { role: "ai", message: "How would you optimize performance in a React dashboard?" },
  { role: "user", message: "I'd use React.memo, lazy loading, and memoization for expensive computations..." },
];

const feedbackCards = [
  { label: "Confidence", value: "92%", color: "text-green-400" },
  { label: "Communication", value: "Excellent", color: "text-[var(--accent-cyan)]" },
  { label: "Clarity", value: "Strong", color: "text-[var(--primary)]" },
  { label: "STAR Structure", value: "Detected", color: "text-purple-400" },
];

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(6,83,197,0.2)_0%,transparent_70%)] blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 w-fit"
            >
              <LucideSparkles className="w-4 h-4 text-[var(--accent-cyan)]" />
              <span className="text-sm font-semibold text-[var(--primary)]">AI-Powered Interview Prep</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Practice Real Interviews
              <br />
              <span className="text-[var(--primary-text)]">with AI Voice Intelligence</span>
            </h1>
            
            <p className="text-xl text-[var(--secondary-text)] leading-relaxed max-w-lg">
              PrismTalk AI simulates real interviews, group discussions, and placement scenarios using live AI voice agents.
            </p>

            <p className="text-base text-[var(--secondary-text)] leading-relaxed max-w-lg">
              Speak naturally with AI interviewers, receive instant feedback, improve confidence, and prepare for placements in a realistic environment.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/login">
              <PremiumButton variant="primary" className="px-8 py-4 text-lg">
                Start Mock Interview
                <LucideArrowRight className="w-5 h-5" />
              </PremiumButton>
            </Link>
            <PremiumButton variant="secondary" className="px-8 py-4 text-lg">
              Explore Features
            </PremiumButton>
          </div>

          <div className="flex flex-wrap gap-3">
            {["Live AI Feedback", "Voice Analysis", "GD Simulator", "Replay Coach"].map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm font-medium text-[var(--secondary-text)]"
              >
                {feature}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Live AI Interview UI */}
        <motion.div
          style={{ y, opacity }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="relative"
        >
          <div className="relative w-full max-w-[600px] mx-auto">
            {/* AI Interview Interface */}
            <GlassCard className="p-6 border-[var(--border)] bg-[var(--card)]">
              {/* AI Interviewer & User Panel */}
              <div className="flex gap-4 mb-6">
                {/* AI Interviewer */}
                <div className="flex-1 p-4 rounded-2xl bg-[rgba(6,83,197,0.08)] border border-[var(--primary)]/20 relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
                      <LucideBot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">AI Interviewer</div>
                      <div className="text-xs text-[var(--secondary-text)] flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
                        Active
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-8">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [4, Math.random() * 20 + 8, 4] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.04 }}
                        className="flex-1 bg-gradient-to-t from-[var(--primary)] to-[var(--accent-cyan)] rounded-full"
                      />
                    ))}
                  </div>
                </div>

                {/* User */}
                <div className="flex-1 p-4 rounded-2xl bg-[rgba(56,189,248,0.08)] border border-[var(--accent-cyan)]/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center">
                      <LucideUser className="w-5 h-5 text-[var(--secondary-text)]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">You</div>
                      <div className="text-xs text-[var(--secondary-text)] flex items-center gap-1">
                        <LucideMic className="w-3 h-3 text-[var(--accent-cyan)]" />
                        Speaking
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-8">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [4, Math.random() * 16 + 6, 4] }}
                        transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.05 }}
                        className="flex-1 bg-gradient-to-t from-[var(--accent-cyan)] to-white rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Conversation */}
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
                {conversationMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.3 }}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === "ai" 
                        ? "bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)]" 
                        : "bg-[var(--card)] border border-[var(--border)]"
                    }`}>
                      {msg.role === "ai" ? (
                        <LucideBot className="w-4 h-4 text-white" />
                      ) : (
                        <LucideUser className="w-4 h-4 text-[var(--secondary-text)]" />
                      )}
                    </div>
                    <div className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.role === "ai"
                        ? "bg-[rgba(6,83,197,0.1)] border border-[var(--primary)]/20"
                        : "bg-[rgba(56,189,248,0.1)] border border-[var(--accent-cyan)]/20"
                    }`}>
                      <p className="text-sm leading-relaxed text-[var(--primary-text)]">{msg.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Real-time Feedback Cards */}
              <div className="grid grid-cols-2 gap-3">
                {feedbackCards.map((card, i) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.1 }}
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]"
                  >
                    <div className="text-xs text-[var(--secondary-text)] mb-1">{card.label}</div>
                    <div className={`text-sm font-bold ${card.color}`}>{card.value}</div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Floating Feedback Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 z-10"
            >
              <GlassCard className="p-3 flex items-center gap-2 bg-[var(--success)]/10 border border-[var(--success)]/20">
                <LucideCheckCircle className="w-4 h-4 text-[var(--success)]" />
                <span className="text-xs font-bold text-[var(--success)]">STAR Method Used</span>
              </GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
