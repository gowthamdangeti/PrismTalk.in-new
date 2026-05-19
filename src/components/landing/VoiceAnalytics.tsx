import { motion } from "framer-motion";
import { LucideBrain, LucideVolume2, LucideActivity, LucideTrendingUp, LucideMic2 } from "lucide-react";

const metrics = [
  {
    label: "Charisma Score",
    value: 92,
    icon: LucideBrain,
    color: "from-blue-500 to-cyan-500",
    description: "Overall presence and engagement",
  },
  {
    label: "Clarity Index",
    value: 88,
    icon: LucideVolume2,
    color: "from-purple-500 to-pink-500",
    description: "Speech clarity and articulation",
  },
  {
    label: "Confidence Level",
    value: 85,
    icon: LucideActivity,
    color: "from-emerald-500 to-teal-500",
    description: "Self-assurance in responses",
  },
  {
    label: "Growth Rate",
    value: 78,
    icon: LucideTrendingUp,
    color: "from-amber-500 to-orange-500",
    description: "Improvement over time",
  },
];

const RhythmBars = () => {
  const bars = [35, 55, 40, 70, 50, 85, 60, 75, 45, 65, 80, 55, 70, 40, 60, 75, 50, 85, 65, 45];
  
  return (
    <div className="flex items-end gap-[2px] h-24">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-sm bg-gradient-to-t from-[var(--primary)]/40 to-[var(--accent-cyan)]/40"
          animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.08, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

const MetricCard = ({ metric, index }: { metric: typeof metrics[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-3xl p-6 group hover:border-[var(--primary)]/20 transition-all duration-500"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
          <metric.icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm font-medium text-[var(--secondary-text)]">{metric.label}</span>
      </div>
      
      <div className="flex items-end gap-3 mb-3">
        <motion.span
          className="text-4xl font-bold text-[var(--primary-text)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {metric.value}
        </motion.span>
        <span className="text-sm text-[var(--secondary-text)] mb-1">/100</span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${metric.value}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.5, duration: 1.2, ease: "easeOut" }}
        />
      </div>

      <p className="text-xs text-[var(--muted-text)] mt-3">{metric.description}</p>
    </motion.div>
  );
};

export const VoiceAnalytics = () => {
  return (
    <section id="analytics" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 dark:opacity-5" style={{ background: "var(--accent-cyan)" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 dark:opacity-5" style={{ background: "#8B5CF6" }} />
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
            <LucideMic2 className="w-4 h-4 text-[var(--accent-cyan)]" />
            Voice Intelligence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-[var(--heading)]"
          >
            Deep Voice
            <br />
            <span className="gradient-text">Analytics</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            AI analyzes every aspect of your voice to provide actionable insights for improvement.
          </motion.p>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>

        {/* Speaking Rhythm Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <h3 className="text-xl font-bold text-[var(--primary-text)] mb-1">Speaking Rhythm Analysis</h3>
              <p className="text-sm text-[var(--secondary-text)]">Real-time cadence and pacing visualization</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                <span className="text-xs text-[var(--secondary-text)]">Optimal Range</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
                <span className="text-xs text-[var(--secondary-text)]">Your Pace</span>
              </div>
            </div>
          </div>
          <RhythmBars />
        </motion.div>
      </div>
    </section>
  );
};
