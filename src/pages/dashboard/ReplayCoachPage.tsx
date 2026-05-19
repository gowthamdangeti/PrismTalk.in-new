import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucidePlay, 
  LucidePause, 
  LucideRotateCcw,
  LucideMessageSquare,
  LucideAlertCircle,
  LucideCheckCircle,
  LucideTrendingUp
} from "lucide-react";
import { useState } from "react";

const timelineFeedback = [
  { time: "00:15", type: "weak", message: "Weak confidence - voice was shaky", icon: LucideAlertCircle },
  { time: "00:32", type: "strong", message: "Strong clarity - excellent articulation", icon: LucideCheckCircle },
  { time: "01:08", type: "weak", message: "Nervous pause - 3 second hesitation", icon: LucideAlertCircle },
  { time: "01:45", type: "strong", message: "Great STAR method structure", icon: LucideCheckCircle },
  { time: "02:20", type: "strong", message: "Confident body language detected", icon: LucideTrendingUp },
];

export default function ReplayCoachPage() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Replay: Google Frontend Interview</h1>
          <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">
            <span>Recorded: March 15, 2024</span>
            <span>Duration: 12:45</span>
            <span className="text-primary">Score: 92/100</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <PremiumButton variant="secondary">
            <LucideRotateCcw className="w-4 h-4" /> Retry Answer
          </PremiumButton>
          <PremiumButton variant="primary">Share Feedback</PremiumButton>
        </div>
      </div>

      <div className="flex-1 grid lg:grid-cols-3 gap-8 min-h-0">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <GlassCard className="flex-1 flex flex-col gap-6 overflow-hidden" hover={false}>
            <div className="aspect-video bg-zinc-900 rounded-2xl relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-zinc-900 to-zinc-950" />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="relative z-10 w-20 h-20 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              >
                {isPlaying ? <LucidePause className="w-8 h-8" /> : <LucidePlay className="w-8 h-8 ml-1" />}
              </motion.button>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-4">
                  <span className="text-white font-mono text-sm">00:00</span>
                  <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "35%" }}
                      className="h-full bg-primary"
                    />
                  </div>
                  <span className="text-white font-mono text-sm">12:45</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-border-subtle pt-4">
              <LucideMessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Live Transcript (Synced)</h3>
              <PremiumButton variant="ghost" className="text-xs h-8 ml-auto">Download</PremiumButton>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 flex flex-col gap-4">
              <div className="p-5 py-4 rounded-[24px] bg-[var(--hover)] text-sm leading-relaxed font-medium border border-[var(--border)]">
                <span className="font-bold text-[var(--primary)] text-[11px] uppercase tracking-wider">00:15</span>
                <p className="mt-2 text-[var(--primary-text)]">"So in my previous role at Acme, we had a situation where the team was divided on the technical approach for a critical feature..."</p>
              </div>
              <div className="p-5 py-4 rounded-[24px] bg-slate-900 text-slate-50 text-sm leading-relaxed font-medium border border-white/[0.06] shadow-sm">
                <span className="font-bold text-[var(--accent-cyan)] text-[11px] uppercase tracking-wider">00:32</span>
                <p className="mt-2 text-slate-50">"I took the initiative to organize a meeting where each side could present their case, and we ultimately found a hybrid solution that satisfied both perspectives."</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex-1 flex flex-col gap-6 overflow-hidden" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideMessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-bold">AI Timeline Feedback</h3>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 flex flex-col gap-4">
              {timelineFeedback.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl bg-[#0F1724] border border-white/[0.06] hover:border-white/[0.10] transition-colors cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    item.type === "strong" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                  }`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{item.time}</span>
                      <span className={`text-xs font-bold uppercase tracking-wider ${
                        item.type === "strong" ? "text-green-400" : "text-red-400"
                      }`}>
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.message}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-4 border-t border-[var(--border)]">
              <div className="p-4 rounded-2xl bg-[#0F1724] border border-white/[0.06]">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-cyan)] mb-2">AI Coach Summary</h4>
                <p className="text-sm leading-relaxed text-slate-200">
                  "Overall excellent performance. Your STAR method usage was strong. Work on reducing nervous pauses by practicing more opening statements."
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
