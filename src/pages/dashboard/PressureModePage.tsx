import { motion } from "framer-motion";
import { LucideShieldAlert, LucideTimer, LucideHeartPulse, LucidePlay, LucideAlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const PressureStages = [
  { level: "Calm", time: "0:00", stress: 15, color: "from-emerald-400 to-green-500", desc: "Standard pace" },
  { level: "Moderate", time: "2:30", stress: 45, color: "from-yellow-400 to-amber-500", desc: "Follow-ups begin" },
  { level: "High", time: "5:00", stress: 75, color: "from-orange-400 to-red-500", desc: "Rapid-fire mode" },
  { level: "Extreme", time: "7:30", stress: 95, color: "from-red-500 to-rose-600", desc: "Maximum pressure" },
];

export default function PressureModePage() {
  const [timeLeft, setTimeLeft] = useState(600);
  
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 600), 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
              <LucideShieldAlert className="w-5 h-5 text-red-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Pressure Mode</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">High-stress interview simulation. Build resilience under pressure.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Start Session
          </motion.button>
        </Link>
      </div>

      {/* Timer & Stress Meter */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-8">
          <div className="text-center mb-6">
            <div className="text-xs text-[var(--muted-text)] uppercase tracking-wider mb-2">Session Timer</div>
            <div className="text-5xl font-bold text-[var(--primary-text)] font-mono">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[var(--secondary-text)]">Stress Level</span>
              <span className="text-sm font-bold text-red-400">75%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[var(--border)] overflow-hidden">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500" initial={{ width: 0 }} animate={{ width: "75%" }} transition={{ duration: 1.5 }} />
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-red-500/5 border border-red-500/20">
            <LucideHeartPulse className="w-6 h-6 text-red-400" />
            <div>
              <div className="text-sm font-semibold text-[var(--primary-text)]">Elevated Heart Rate Detected</div>
              <div className="text-xs text-[var(--secondary-text)]">AI adjusting difficulty in real-time</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-3">
          {PressureStages.map((stage, i) => (
            <motion.div key={stage.level} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center shrink-0`}>
                <span className="text-lg font-bold text-white">{stage.stress}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--primary-text)]">{stage.level}</span>
                  <span className="text-xs text-[var(--muted-text)] font-mono">{stage.time}</span>
                </div>
                <p className="text-xs text-[var(--secondary-text)]">{stage.desc}</p>
              </div>
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stage.color}`} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pressure Features */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">Pressure Features</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: LucideTimer, title: "Countdown Pressure", desc: "Visible timer creates urgency" },
            { icon: LucideAlertTriangle, title: "Interrupt Mode", desc: "AI interrupts mid-answer" },
            { icon: LucideShieldAlert, title: "Escalating Difficulty", desc: "Questions get harder over time" },
          ].map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="glass rounded-xl p-5 hover:border-red-500/20 transition-all cursor-default group">
              <feature.icon className="w-6 h-6 text-red-400 mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-sm font-semibold text-[var(--primary-text)] mb-1">{feature.title}</h4>
              <p className="text-xs text-[var(--secondary-text)]">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
