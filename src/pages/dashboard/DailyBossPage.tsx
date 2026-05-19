import { motion } from "framer-motion";
import { LucideTrophy, LucideTimer, LucideAward, LucideZap, LucidePlay, LucideFlame } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function DailyBossPage() {
  const [timeLeft, setTimeLeft] = useState(3600);
  
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <LucideTrophy className="w-5 h-5 text-rose-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Daily Boss</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Ultra-difficult daily challenge. Survive to earn rare badges.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Face the Boss
          </motion.button>
        </Link>
      </div>

      {/* Boss Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-red-500/5" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs text-rose-400 font-bold uppercase tracking-wider mb-1">Today's Boss</div>
              <h2 className="text-2xl font-bold text-[var(--primary-text)]">The Interrogator</h2>
              <p className="text-sm text-[var(--secondary-text)] mt-1">Difficulty: Legendary • XP: 500</p>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center">
              <LucideFlame className="w-10 h-10 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <LucideTimer className="w-5 h-5 text-rose-400" />
              <span className="text-lg font-bold text-[var(--primary-text)] font-mono">
                {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            </div>
            <span className="text-xs text-[var(--secondary-text)]">until reset</span>
          </div>
        </div>
      </motion.div>

      {/* Rewards */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: LucideAward, title: "Survivor Badge", desc: "Complete without panic", rarity: "Rare" },
          { icon: LucideZap, title: "Speed Demon", desc: "Finish under 5 minutes", rarity: "Epic" },
          { icon: LucideTrophy, title: "Boss Slayer", desc: "Score 90% or higher", rarity: "Legendary" },
        ].map((reward, i) => (
          <motion.div key={reward.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5 hover:border-rose-500/20 transition-all cursor-default group">
            <reward.icon className="w-8 h-8 text-rose-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-sm font-semibold text-[var(--primary-text)] mb-1">{reward.title}</h4>
            <p className="text-xs text-[var(--secondary-text)] mb-2">{reward.desc}</p>
            <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">{reward.rarity}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
