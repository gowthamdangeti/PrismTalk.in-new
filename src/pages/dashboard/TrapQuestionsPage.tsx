import { motion } from "framer-motion";
import { LucideMessageSquare, LucideAlertTriangle, LucideBrain, LucidePlay } from "lucide-react";
import { Link } from "react-router-dom";

const trapQuestions = [
  { question: "What's your biggest weakness?", trap: "Don't give cliché answers. Be genuine but strategic.", difficulty: "Medium" },
  { question: "Where do you see yourself in 5 years?", trap: "Avoid sounding too ambitious or too complacent.", difficulty: "Hard" },
  { question: "Why should we hire you over others?", trap: "Don't badmouth competitors. Focus on your unique value.", difficulty: "Hard" },
  { question: "Tell me about a time you failed.", trap: "Show growth, not just the failure itself.", difficulty: "Medium" },
];

export default function TrapQuestionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <LucideMessageSquare className="w-5 h-5 text-rose-400" />
            </div>
            <h1 className="text-3xl font-bold text-[var(--primary-text)]">Trap Questions</h1>
          </div>
          <p className="text-sm text-[var(--secondary-text)]">AI generates misleading questions to test your critical thinking.</p>
        </div>
        <Link to="/mock-interview">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 transition-shadow">
            <LucidePlay className="w-4 h-4" /> Start Challenge
          </motion.button>
        </Link>
      </div>

      {/* Trap Questions */}
      <div className="grid md:grid-cols-2 gap-4">
        {trapQuestions.map((trap, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <LucideAlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[var(--primary-text)] mb-2">"{trap.question}"</p>
                <p className="text-xs text-[var(--secondary-text)]">{trap.trap}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${trap.difficulty === "Hard" ? "bg-red-500/10 text-red-400" : "bg-amber-500/10 text-amber-400"}`}>{trap.difficulty}</span>
              <LucideBrain className="w-4 h-4 text-[var(--muted-text)]" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Challenge Intensity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-6 hover:border-rose-500/20 transition-all">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-4">Challenge Intensity</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Misleading Rate", value: "73%", color: "text-rose-400" },
            { label: "Critical Thinking", value: "88%", color: "text-emerald-400" },
            { label: "Trap Detection", value: "65%", color: "text-amber-400" },
          ].map((metric) => (
            <div key={metric.label} className="text-center">
              <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
              <div className="text-xs text-[var(--secondary-text)] mt-1">{metric.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
