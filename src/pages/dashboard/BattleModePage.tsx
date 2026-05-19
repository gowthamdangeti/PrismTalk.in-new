import { motion } from "framer-motion";
import { LucideSwords, LucideUser, LucideTrophy, LucidePlay } from "lucide-react";
import { Link } from "react-router-dom";

export default function BattleModePage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <LucideSwords className="w-5 h-5 text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Battle Mode</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Two candidates answer the same question. AI evaluates the winner.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Enter Battle
          </motion.button>
        </Link>
      </div>

      {/* Battle Arena */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Player 1 */}
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
              <LucideUser className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[var(--primary-text)]">You</h3>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--secondary-text)]">Confidence</span>
                <span className="font-bold text-blue-400">87%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
                <motion.div className="h-full rounded-full bg-blue-500" initial={{ width: 0 }} animate={{ width: "87%" }} transition={{ duration: 1.5 }} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--secondary-text)]">Persuasion</span>
                <span className="font-bold text-blue-400">82%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
                <motion.div className="h-full rounded-full bg-blue-500" initial={{ width: 0 }} animate={{ width: "82%" }} transition={{ duration: 1.5, delay: 0.2 }} />
              </div>
            </div>
          </div>

          {/* VS */}
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-black text-[var(--muted-text)] mb-2">VS</div>
              <LucideTrophy className="w-8 h-8 text-amber-400 mx-auto" />
              <div className="text-xs text-[var(--secondary-text)] mt-2">AI evaluates winner</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Battle Features */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { title: "Live Comparison", desc: "See both answers side by side" },
          { title: "Confidence Battle", desc: "Real-time confidence meter" },
          { title: "AI Winner", desc: "Unbiased AI evaluation" },
        ].map((feature, i) => (
          <motion.div key={feature.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5 hover:border-blue-500/20 transition-all cursor-default group">
            <h4 className="text-sm font-semibold text-[var(--primary-text)] mb-1 group-hover:text-blue-400 transition-colors">{feature.title}</h4>
            <p className="text-xs text-[var(--secondary-text)]">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
