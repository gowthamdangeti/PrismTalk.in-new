import { motion } from "framer-motion";
import { LucideActivity, LucideWifiOff, LucideShuffle, LucideVolumeX, LucidePlay, LucideAlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const chaosEvents = [
  { icon: LucideWifiOff, title: "Connection Drops", desc: "Simulated lag and disconnections", frequency: "Every 2-3 min" },
  { icon: LucideShuffle, title: "Topic Switching", desc: "AI randomly changes subjects mid-answer", frequency: "Every 90 sec" },
  { icon: LucideVolumeX, title: "Audio Distortion", desc: "Background noise and echo effects", frequency: "Random" },
  { icon: LucideActivity, title: "Rapid Questions", desc: "Multiple questions without pause", frequency: "Burst mode" },
];

export default function ChaosModePage() {
  const [chaosLevel, setChaosLevel] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => setChaosLevel(prev => Math.min(100, prev + Math.random() * 5)), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <LucideActivity className="w-5 h-5 text-amber-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Chaos Mode</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Unpredictable interview environment. Test your adaptability.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-semibold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Enter Chaos
          </motion.button>
        </Link>
      </div>

      {/* Chaos Level Meter */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[var(--primary-text)]">Chaos Level</h3>
          <span className="text-2xl font-bold text-amber-400">{Math.round(chaosLevel)}%</span>
        </div>
        <div className="w-full h-4 rounded-full bg-[var(--border)] overflow-hidden">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500" animate={{ width: `${chaosLevel}%` }} transition={{ duration: 0.5 }} />
        </div>
        <div className="flex items-center gap-2 mt-3">
          <LucideAlertTriangle className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-[var(--secondary-text)]">Chaos events intensify as level increases</span>
        </div>
      </motion.div>

      {/* Chaos Events */}
      <div className="grid md:grid-cols-2 gap-4">
        {chaosEvents.map((event, i) => (
          <motion.div key={event.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <event.icon className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--primary-text)] mb-1">{event.title}</h4>
                <p className="text-xs text-[var(--secondary-text)] mb-2">{event.desc}</p>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">{event.frequency}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
