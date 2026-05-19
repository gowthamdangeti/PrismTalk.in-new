import { motion } from "framer-motion";
import { LucideBrain, LucideClock, LucideCheckCircle2, LucideXCircle } from "lucide-react";

const timeline = [
  {
    week: "Week 1",
    confidence: 45,
    mistakes: ["Unclear answers", "No structure", "Low energy"],
    improvements: [],
    status: "starting",
  },
  {
    week: "Week 2",
    confidence: 58,
    mistakes: ["Interrupted AI", "Weak examples"],
    improvements: ["Better structure", "More confident tone"],
    status: "improving",
  },
  {
    week: "Week 3",
    confidence: 72,
    mistakes: ["Nervous filler words"],
    improvements: ["STAR method applied", "Stronger examples", "Better pacing"],
    status: "growing",
  },
  {
    week: "Week 4",
    confidence: 87,
    mistakes: [],
    improvements: ["Consistent confidence", "Clear communication", "Professional presence"],
    status: "mastered",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "starting": return "text-[var(--muted-text)]";
    case "improving": return "text-yellow-400";
    case "growing": return "text-[var(--accent-cyan)]";
    case "mastered": return "text-[var(--success)]";
    default: return "text-[var(--secondary-text)]";
  }
};

const getStatusBg = (status: string) => {
  switch (status) {
    case "starting": return "bg-[var(--muted-text)]/10";
    case "improving": return "bg-yellow-500/10";
    case "growing": return "bg-[var(--accent-cyan)]/10";
    case "mastered": return "bg-[var(--success)]/10";
    default: return "bg-[var(--border)]";
  }
};

export const AdaptiveMemory = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 dark:opacity-5" style={{ background: "#8B5CF6" }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-[var(--secondary-text)]"
          >
            <LucideBrain className="w-4 h-4 text-purple-400" />
            AI Memory Engine
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-[var(--heading)]"
          >
            Your AI
            <br />
            <span className="gradient-text">Remembers Everything</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            Track your journey from first interview to placement-ready. AI adapts to your progress and personalizes every session.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--primary)]/20 via-[var(--accent-cyan)]/20 to-[var(--success)]/20 hidden md:block" />

          <div className="flex flex-col gap-8">
            {timeline.map((week, i) => (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--background)] border-2 border-[var(--primary)] z-10" style={{ top: "24px" }}>
                  <div className="w-full h-full rounded-full bg-[var(--primary)] animate-pulse" />
                </div>

                {/* Content Card */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="glass rounded-3xl p-6">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl ${getStatusBg(week.status)} flex items-center justify-center`}>
                        <LucideClock className={`w-6 h-6 ${getStatusColor(week.status)}`} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[var(--primary-text)]">{week.week}</div>
                        <div className={`text-xs font-medium ${getStatusColor(week.status)}`}>
                          {week.status.charAt(0).toUpperCase() + week.status.slice(1)}
                        </div>
                      </div>
                      <div className="ml-auto">
                        <div className="text-2xl font-bold text-[var(--primary-text)]">{week.confidence}%</div>
                        <div className="text-xs text-[var(--secondary-text)]">Confidence</div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden mb-4">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${week.confidence}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + 0.3, duration: 1, ease: "easeOut" }}
                      />
                    </div>

                    {/* Mistakes & Improvements */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      {week.mistakes.length > 0 && (
                        <div>
                          <div className="text-xs font-medium text-[var(--danger)] mb-2 flex items-center gap-1">
                            <LucideXCircle className="w-3 h-3" />
                            Past Mistakes
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {week.mistakes.map((m, j) => (
                              <span key={j} className="px-2 py-1 rounded-lg bg-[var(--danger)]/5 text-xs text-[var(--danger)]">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {week.improvements.length > 0 && (
                        <div>
                          <div className="text-xs font-medium text-[var(--success)] mb-2 flex items-center gap-1">
                            <LucideCheckCircle2 className="w-3 h-3" />
                            Improvements
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {week.improvements.map((imp, j) => (
                              <span key={j} className="px-2 py-1 rounded-lg bg-[var(--success)]/5 text-xs text-[var(--success)]">
                                {imp}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
