import { motion } from "framer-motion";
import { LucideFlame, LucideAlertCircle, LucideThumbsDown, LucideEye, LucidePlay, LucideArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const toxicBehaviors = [
  { icon: LucideAlertCircle, title: "Skeptical Responses", desc: "AI questions every claim you make", intensity: 85 },
  { icon: LucideThumbsDown, title: "Cold Reactions", desc: "Minimal positive feedback, maximum scrutiny", intensity: 90 },
  { icon: LucideEye, title: "Interruption Mode", desc: "Cuts you off mid-sentence to test composure", intensity: 75 },
  { icon: LucideFlame, title: "Challenge Escalation", desc: "Increases hostility as you progress", intensity: 95 },
];

export default function ToxicInterviewerPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <LucideFlame className="w-5 h-5 text-purple-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Toxic Interviewer</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">Aggressive AI persona that tests your emotional resilience.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Enter Arena
          </motion.button>
        </Link>
      </div>

      {/* Toxic Behaviors */}
      <div className="grid md:grid-cols-2 gap-4">
        {toxicBehaviors.map((behavior, i) => (
          <motion.div key={behavior.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                <behavior.icon className="w-5 h-5 text-purple-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-[var(--primary-text)] mb-1">{behavior.title}</h4>
                <p className="text-xs text-[var(--secondary-text)] mb-3">{behavior.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--muted-text)]">Intensity</span>
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500" initial={{ width: 0 }} animate={{ width: `${behavior.intensity}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 1 }} />
                  </div>
                  <span className="text-xs font-bold text-purple-400">{behavior.intensity}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tips */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-4">Survival Tips</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {["Stay calm under pressure", "Don't take it personally", "Use data to defend claims", "Maintain professional tone", "Pause before responding", "Redirect to your strengths"].map((tip) => (
            <div key={tip} className="flex items-center gap-2 text-sm text-[var(--secondary-text)]">
              <LucideArrowRight className="w-4 h-4 text-purple-400 shrink-0" />
              {tip}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
