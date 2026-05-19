import { motion } from "framer-motion";
import { LucideSwords, LucideBrain, LucideMic, LucideZap, LucidePlay } from "lucide-react";
import { Link } from "react-router-dom";

const debateTopics = [
  "AI will replace human creativity in the workplace",
  "Remote work is more productive than office work",
  "Social media does more harm than good",
  "Universal basic income is necessary",
];

export default function DebateDuelPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <LucideSwords className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Debate Duel</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Engage in structured debates with AI. Train your argumentation skills.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Start Debate
          </motion.button>
        </Link>
      </div>

      {/* Debate Phases */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { icon: LucideBrain, phase: "Opening", time: "0-2 min", desc: "AI presents topic & stance" },
          { icon: LucideMic, phase: "Argument", time: "2-5 min", desc: "Build your case" },
          { icon: LucideSwords, phase: "Rebuttal", time: "5-8 min", desc: "AI challenges your points" },
          { icon: LucideZap, phase: "Closing", time: "8-10 min", desc: "Final summary" },
        ].map((phase, i) => (
          <motion.div key={phase.phase} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5 text-center">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <phase.icon className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-sm font-bold text-[var(--primary-text)] mb-1">{phase.phase}</h4>
            <div className="text-xs text-emerald-400 font-mono mb-2">{phase.time}</div>
            <p className="text-xs text-[var(--secondary-text)]">{phase.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Topics */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">Featured Topics</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {debateTopics.map((topic, i) => (
            <motion.div key={topic} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.05 }} className="glass rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group">
              <LucideSwords className="w-5 h-5 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-[var(--primary-text)]">{topic}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
