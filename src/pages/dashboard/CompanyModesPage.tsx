import { motion } from "framer-motion";
import { LucideBuilding2, LucideArrowRight, LucideStar, LucideCode, LucideRocket } from "lucide-react";
import { Link } from "react-router-dom";

const companyModes = [
  { name: "Google", icon: LucideCode, desc: "Technical depth, problem-solving focus", questions: 45, difficulty: "Hard", color: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10" },
  { name: "Amazon", icon: LucideStar, desc: "Leadership principles, behavioral focus", questions: 38, difficulty: "Hard", color: "from-amber-500 to-orange-500", bg: "bg-amber-500/10" },
  { name: "Meta", icon: LucideRocket, desc: "Product thinking, culture fit", questions: 32, difficulty: "Medium", color: "from-purple-500 to-pink-500", bg: "bg-purple-500/10" },
  { name: "Startup Founder", icon: LucideBuilding2, desc: "Hustle mindset, adaptability test", questions: 25, difficulty: "Extreme", color: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10" },
];

export default function CompanyModesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
            <LucideBuilding2 className="w-5 h-5 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--primary-text)]">Company Modes</h1>
        </div>
        <p className="text-sm text-[var(--secondary-text)]">Company-specific interview simulations with unique behavior patterns.</p>
      </div>

      {/* Company Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {companyModes.map((company, i) => (
          <motion.div key={company.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-2xl p-6 group hover:border-[var(--primary)]/20 transition-all">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${company.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <company.icon className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-bold text-[var(--primary-text)]">{company.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${company.difficulty === "Extreme" ? "bg-red-500/10 text-red-400" : company.difficulty === "Hard" ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}>{company.difficulty}</span>
                </div>
                <p className="text-sm text-[var(--secondary-text)] mb-3">{company.desc}</p>
                <div className="flex items-center gap-4 text-xs text-[var(--muted-text)]">
                  <span>{company.questions} questions</span>
                  <span>•</span>
                  <span>~{Math.round(company.questions * 2.5)} min</span>
                </div>
              </div>
            </div>
            <Link to="/mock-interview" className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity">
              Start Interview <LucideArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-6">
        <h3 className="text-lg font-bold text-[var(--primary-text)] mb-4">Your Company Performance</h3>
        <div className="grid grid-cols-4 gap-4">
          {companyModes.map((company) => (
            <div key={company.name} className="text-center">
              <div className="text-2xl font-bold text-[var(--primary-text)]">{Math.floor(Math.random() * 20 + 75)}%</div>
              <div className="text-xs text-[var(--secondary-text)] mt-1">{company.name}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
