import { motion } from "framer-motion";
import { LucideSparkles, LucideSmile, LucideAlertTriangle, LucideEye, LucideZap, LucidePlay } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const personalities = [
  { icon: LucideSmile, name: "Friendly", desc: "Warm, encouraging, supportive", color: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10", intensity: 30 },
  { icon: LucideEye, name: "Skeptical", desc: "Questions everything, demands proof", color: "from-purple-500 to-pink-500", bg: "bg-purple-500/10", intensity: 65 },
  { icon: LucideAlertTriangle, name: "Aggressive", desc: "Interrupts, challenges, pressures", color: "from-red-500 to-orange-500", bg: "bg-red-500/10", intensity: 90 },
  { icon: LucideZap, name: "Rapid-Fire", desc: "Fast questions, no thinking time", color: "from-amber-500 to-yellow-500", bg: "bg-amber-500/10", intensity: 85 },
];

export default function PersonalitySwitcherPage() {
  const [activePersonality, setActivePersonality] = useState(0);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center">
              <LucideSparkles className="w-5 h-5 text-pink-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Personality AI</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">AI dynamically switches behavior to test your adaptability.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Start Session
          </motion.button>
        </Link>
      </div>

      {/* Active Personality */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8">
        <div className="text-center mb-6">
          <div className="text-xs text-[var(--muted-text)] uppercase tracking-wider mb-2">Current Personality</div>
          <div className="flex items-center justify-center gap-3">
            {(() => {
              const Icon = personalities[activePersonality].icon;
              return <Icon className="w-8 h-8 text-pink-400" />;
            })()}
            <h2 className="text-2xl font-bold text-[var(--primary-text)]">{personalities[activePersonality].name}</h2>
          </div>
          <p className="text-sm text-[var(--secondary-text)] mt-2">{personalities[activePersonality].desc}</p>
        </div>
        <div className="flex items-center justify-center gap-2">
          {personalities.map((p, i) => (
            <button key={p.name} onClick={() => setActivePersonality(i)} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${i === activePersonality ? `bg-gradient-to-br ${p.color} scale-110` : "bg-[var(--card)] hover:bg-[var(--hover)]"}`}>
              <p.icon className={`w-5 h-5 ${i === activePersonality ? "text-white" : "text-[var(--secondary-text)]"}`} />
            </button>
          ))}
        </div>
      </motion.div>

      {/* All Personalities */}
      <div className="grid md:grid-cols-2 gap-4">
        {personalities.map((personality, i) => (
          <motion.div key={personality.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`glass rounded-xl p-5 ${i === activePersonality ? "border-[var(--primary)]/30" : ""}`}>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl ${personality.bg} flex items-center justify-center shrink-0`}>
                <personality.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold text-[var(--primary-text)]">{personality.name}</h4>
                  <span className="text-xs text-[var(--muted-text)]">{personality.intensity}% intensity</span>
                </div>
                <p className="text-xs text-[var(--secondary-text)] mb-3">{personality.desc}</p>
                <div className="w-full h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                  <motion.div className={`h-full rounded-full bg-gradient-to-r ${personality.color}`} initial={{ width: 0 }} animate={{ width: `${personality.intensity}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 1 }} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
