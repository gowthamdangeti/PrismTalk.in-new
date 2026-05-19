import { motion } from "framer-motion";
import { LucideTarget, LucideBrain, LucideClock, LucideAlertCircle, LucideCheckCircle } from "lucide-react";

const memoryTimeline = [
  { week: "Week 1", confidence: 45, mistakes: ["Unclear answers", "No structure"], improvements: [] },
  { week: "Week 2", confidence: 58, mistakes: ["Weak examples"], improvements: ["Better structure"] },
  { week: "Week 3", confidence: 72, mistakes: ["Filler words"], improvements: ["STAR method", "Stronger examples"] },
  { week: "Week 4", confidence: 87, mistakes: [], improvements: ["Consistent confidence", "Clear communication"] },
];

const weakTopics = ["System Design", "Behavioral Questions", "Salary Negotiation"];
const hesitationMoments = ["Technical explanations", "Leadership stories", "Conflict resolution"];

export default function MemoryEnginePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
            <LucideTarget className="w-5 h-5 text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--primary-text)]">Memory Engine</h1>
        </div>
        <p className="text-sm text-[var(--secondary-text)]">AI remembers your patterns, weaknesses, and growth trajectory.</p>
      </div>

      {/* Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-6">Confidence Growth Timeline</h3>
        <div className="space-y-4">
          {memoryTimeline.map((week, i) => (
            <motion.div key={week.week} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-4">
              <div className="w-16 text-sm font-bold text-[var(--primary-text)]">{week.week}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                    <span className="text-lg font-bold text-violet-400">{week.confidence}%</span>
                  </div>
                  <div className="flex-1 h-2 rounded-full bg-[var(--border)] overflow-hidden">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500" initial={{ width: 0 }} animate={{ width: `${week.confidence}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 1 }} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {week.mistakes.map(m => (
                    <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 flex items-center gap-1">
                      <LucideAlertCircle className="w-3 h-3" /> {m}
                    </span>
                  ))}
                  {week.improvements.map(imp => (
                    <span key={imp} className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center gap-1">
                      <LucideCheckCircle className="w-3 h-3" /> {imp}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weak Topics & Hesitation */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <LucideBrain className="w-5 h-5 text-violet-400" />
            <h3 className="text-lg font-bold text-[var(--primary-text)]">Weak Topics</h3>
          </div>
          <div className="flex flex-col gap-2">
            {weakTopics.map((topic) => (
              <div key={topic} className="flex items-center justify-between p-3 rounded-lg bg-[var(--card)]">
                <span className="text-sm text-[var(--primary-text)]">{topic}</span>
                <span className="text-xs text-red-400">Needs work</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <LucideClock className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-[var(--primary-text)]">Hesitation Moments</h3>
          </div>
          <div className="flex flex-col gap-2">
            {hesitationMoments.map((moment) => (
              <div key={moment} className="flex items-center justify-between p-3 rounded-lg bg-[var(--card)]">
                <span className="text-sm text-[var(--primary-text)]">{moment}</span>
                <span className="text-xs text-amber-400">High hesitation</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
