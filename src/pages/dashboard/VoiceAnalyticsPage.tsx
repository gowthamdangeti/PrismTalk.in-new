import { motion } from "framer-motion";
import { LucideBarChart3, LucideBrain, LucideVolume2, LucideActivity, LucideTarget } from "lucide-react";
import { useState, useEffect } from "react";

const RhythmBars = () => {
  const bars = [35, 55, 40, 70, 50, 85, 60, 75, 45, 65, 80, 55, 70, 40, 60, 75, 50, 85, 65, 45];
  return (
    <div className="flex items-end gap-[2px] h-24">
      {bars.map((h, i) => (
        <motion.div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-[var(--primary)]/40 to-[var(--accent-cyan)]/40" animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.08 }} />
      ))}
    </div>
  );
};

const ScoreRing = ({ value, label, color }: { value: number; label: string; color: string }) => {
  const [animated, setAnimated] = useState(0);
  useEffect(() => { const t = setTimeout(() => setAnimated(value), 300); return () => clearTimeout(t); }, [value]);
  const radius = 30;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animated / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r={radius} fill="none" stroke="var(--border)" strokeWidth="5" />
          <motion.circle cx="36" cy="36" r={radius} fill="none" stroke={color} strokeWidth="5" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }} transition={{ duration: 1.5, ease: "easeOut" }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center"><span className="text-lg font-bold text-[var(--primary-text)]">{animated}</span></div>
      </div>
      <span className="text-xs text-[var(--secondary-text)]">{label}</span>
    </div>
  );
};

export default function VoiceAnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
            <LucideBarChart3 className="w-5 h-5 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--primary-text)]">Voice Intelligence</h1>
        </div>
        <p className="text-sm text-[var(--secondary-text)]">Deep analysis of your voice patterns and communication metrics.</p>
      </div>

      {/* Score Rings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-6">Voice Metrics</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {[
            { value: 92, label: "Charisma", color: "#3B82F6" },
            { value: 88, label: "Clarity", color: "#8B5CF6" },
            { value: 85, label: "Energy", color: "#F59E0B" },
            { value: 78, label: "Presence", color: "#10B981" },
            { value: 94, label: "Pacing", color: "#06B6D4" },
            { value: 82, label: "Tone", color: "#EC4899" },
          ].map((metric) => (
            <ScoreRing key={metric.label} value={metric.value} label={metric.label} color={metric.color} />
          ))}
        </div>
      </motion.div>

      {/* Rhythm Analysis */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-4">Speaking Rhythm</h3>
        <RhythmBars />
        <div className="flex items-center justify-between mt-4 text-xs text-[var(--secondary-text)]">
          <span>Slow</span>
          <span>Optimal Range</span>
          <span>Fast</span>
        </div>
      </motion.div>

      {/* Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { icon: LucideBrain, title: "Filler Words", value: "12/min", status: "High", color: "text-red-400" },
          { icon: LucideVolume2, title: "Volume Range", value: "65-82 dB", status: "Good", color: "text-emerald-400" },
          { icon: LucideActivity, title: "Speech Rate", value: "145 wpm", status: "Optimal", color: "text-emerald-400" },
          { icon: LucideTarget, title: "Articulation", value: "94%", status: "Excellent", color: "text-emerald-400" },
        ].map((insight, i) => (
          <motion.div key={insight.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="glass rounded-xl p-4 flex items-center gap-4">
            <insight.icon className="w-5 h-5 text-[var(--primary)]" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-[var(--primary-text)]">{insight.title}</div>
              <div className="text-xs text-[var(--secondary-text)]">{insight.value}</div>
            </div>
            <span className={`text-xs font-bold ${insight.color}`}>{insight.status}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
