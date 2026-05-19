import { motion } from "framer-motion";
import { LucideAlertTriangle, LucideActivity, LucideTrendingDown, LucideZap, LucideHeartPulse } from "lucide-react";

const panicSpikes = [
  { time: "02:15", trigger: "Technical deep-dive question", severity: 85 },
  { time: "05:30", trigger: "Salary expectation question", severity: 70 },
  { time: "08:45", trigger: "Conflict scenario", severity: 90 },
  { time: "11:20", trigger: "Weakness question", severity: 65 },
];

export default function ConfidenceTrackerPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
            <LucideAlertTriangle className="w-5 h-5 text-orange-400" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--primary-text)]">Confidence Tracker</h1>
        </div>
        <p className="text-sm text-[var(--secondary-text)]">Real-time panic detection and emotional pressure analysis.</p>
      </div>

      {/* Panic Spikes */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-4">Panic Spike Timeline</h3>
        <div className="space-y-3">
          {panicSpikes.map((spike, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-4 p-4 rounded-xl bg-[var(--card)] border border-[var(--border)]">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${spike.severity > 80 ? "bg-red-500/10" : spike.severity > 60 ? "bg-amber-500/10" : "bg-emerald-500/10"}`}>
                <LucideActivity className={`w-5 h-5 ${spike.severity > 80 ? "text-red-400" : spike.severity > 60 ? "text-amber-400" : "text-emerald-400"}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--primary-text)]">{spike.trigger}</span>
                  <span className="text-xs text-[var(--muted-text)] font-mono">{spike.time}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                    <motion.div className={`h-full rounded-full ${spike.severity > 80 ? "bg-red-500" : spike.severity > 60 ? "bg-amber-500" : "bg-emerald-500"}`} initial={{ width: 0 }} animate={{ width: `${spike.severity}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 1 }} />
                  </div>
                  <span className="text-xs font-bold text-[var(--secondary-text)]">{spike.severity}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Metrics */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: LucideHeartPulse, label: "Avg Heart Rate", value: "92 bpm", trend: "+12%", color: "text-red-400" },
          { icon: LucideTrendingDown, label: "Confidence Drop", value: "-23%", trend: "Recovering", color: "text-amber-400" },
          { icon: LucideZap, label: "Recovery Time", value: "4.2s", trend: "Improving", color: "text-emerald-400" },
        ].map((metric, i) => (
          <motion.div key={metric.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="glass rounded-xl p-5 hover:border-orange-500/20 transition-all cursor-default group">
            <metric.icon className={`w-6 h-6 ${metric.color} mb-3 group-hover:scale-110 transition-transform`} />
            <div className="text-2xl font-bold text-[var(--primary-text)]">{metric.value}</div>
            <div className="text-xs text-[var(--secondary-text)] mt-1">{metric.label}</div>
            <div className={`text-xs font-medium mt-1 ${metric.color}`}>{metric.trend}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
