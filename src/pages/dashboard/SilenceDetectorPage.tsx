import { motion } from "framer-motion";
import { LucideClock, LucideAlertCircle, LucidePlay, LucideAlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const silenceEvents = [
  { time: "01:23", duration: "4.2s", type: "Hesitation", recovery: "2.1s" },
  { time: "03:45", duration: "6.8s", type: "Panic Silence", recovery: "3.5s" },
  { time: "07:12", duration: "3.1s", type: "Thinking Pause", recovery: "1.2s" },
  { time: "09:30", duration: "8.5s", type: "Panic Silence", recovery: "4.8s" },
];

export default function SilenceDetectorPage() {
  const [silenceTimer, setSilenceTimer] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSilenceTimer(t => t + 0.1);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <LucideClock className="w-5 h-5 text-cyan-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Silence Detector</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Detect hesitation, long pauses, and panic silence in real-time.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Start Detection
          </motion.button>
        </Link>
      </div>

      {/* Live Silence Monitor */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8">
        <div className="text-center mb-6">
          <div className="text-xs text-[var(--muted-text)] uppercase tracking-wider mb-2">Current Silence Duration</div>
          <div className={`text-5xl font-bold font-mono ${silenceTimer > 5 ? "text-red-400" : silenceTimer > 2 ? "text-amber-400" : "text-emerald-400"}`}>
            {silenceTimer.toFixed(1)}s
          </div>
          <div className={`text-sm mt-2 flex items-center justify-center gap-2 ${silenceTimer > 5 ? "text-red-400" : "text-[var(--secondary-text)]"}`}>
            {silenceTimer > 5 ? <><LucideAlertTriangle className="w-4 h-4" /> Panic silence detected!</> : silenceTimer > 2 ? "Hesitation detected" : "Speaking normally"}
          </div>
        </div>
        <div className="w-full h-4 rounded-full bg-[var(--border)] overflow-hidden">
          <motion.div className={`h-full rounded-full ${silenceTimer > 5 ? "bg-red-500" : silenceTimer > 2 ? "bg-amber-500" : "bg-emerald-500"}`} animate={{ width: `${Math.min(100, silenceTimer * 10)}%` }} transition={{ duration: 0.1 }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-[var(--muted-text)]">
          <span>0s</span>
          <span>5s (Warning)</span>
          <span>10s (Panic)</span>
        </div>
      </motion.div>

      {/* Silence Events */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">Detected Silence Events</h3>
        <div className="space-y-3">
          {silenceEvents.map((event, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="glass rounded-xl p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${event.duration.includes("8") || event.duration.includes("6") ? "bg-red-500/10" : "bg-amber-500/10"}`}>
                <LucideAlertCircle className={`w-5 h-5 ${event.duration.includes("8") || event.duration.includes("6") ? "text-red-400" : "text-amber-400"}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--primary-text)]">{event.type}</span>
                  <span className="text-xs text-[var(--muted-text)] font-mono">{event.time}</span>
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-[var(--secondary-text)]">Duration: {event.duration}</span>
                  <span className="text-xs text-emerald-400">Recovery: {event.recovery}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: "Total Pauses", value: "23", color: "text-cyan-400" },
          { label: "Avg Silence", value: "3.8s", color: "text-amber-400" },
          { label: "Recovery Rate", value: "87%", color: "text-emerald-400" },
        ].map((stat) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5 text-center hover:border-cyan-500/20 transition-all cursor-default">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-[var(--secondary-text)] mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
