import { motion } from "framer-motion";
import { LucideSwords, LucideMic, LucideBrain, LucideZap, LucideArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DebatePhases = [
  {
    phase: "Opening",
    time: "0:00 - 2:00",
    description: "AI presents the debate topic and your stance",
    icon: LucideBrain,
    color: "from-blue-500 to-cyan-500",
  },
  {
    phase: "Argument",
    time: "2:00 - 5:00",
    description: "Build your case with evidence and reasoning",
    icon: LucideMic,
    color: "from-purple-500 to-pink-500",
  },
  {
    phase: "Rebuttal",
    time: "5:00 - 8:00",
    description: "AI challenges your points with counter-arguments",
    icon: LucideSwords,
    color: "from-amber-500 to-orange-500",
  },
  {
    phase: "Closing",
    time: "8:00 - 10:00",
    description: "Final summary and impact assessment",
    icon: LucideZap,
    color: "from-emerald-500 to-teal-500",
  },
];

const DebateTopics = [
  "AI will replace human creativity in the workplace",
  "Remote work is more productive than office work",
  "Social media does more harm than good",
  "Universal basic income is necessary for the future",
];

export const DebateArena = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 dark:opacity-5" style={{ background: "#8B5CF6" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 dark:opacity-5" style={{ background: "var(--primary)" }} />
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
            <LucideSwords className="w-4 h-4 text-purple-400" />
            AI Debate Arena
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-[var(--heading)]"
          >
            Train Your
            <br />
            <span className="gradient-text">Argumentation Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            Engage in structured debates with AI that challenges your reasoning, logic, and persuasive abilities.
          </motion.p>
        </div>

        {/* Debate Visualization */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Debate UI */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8"
          >
            {/* Topic */}
            <div className="mb-8">
              <div className="text-xs text-[var(--muted-text)] uppercase tracking-wider mb-2">Current Topic</div>
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                <p className="text-sm font-medium text-[var(--primary-text)]">
                  "AI will replace human creativity in the workplace"
                </p>
              </div>
            </div>

            {/* Sides */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <LucideBrain className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-sm font-semibold text-blue-400">You</span>
                </div>
                <p className="text-xs text-[var(--secondary-text)]">Arguing FOR the motion</p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <LucideSwords className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-sm font-semibold text-purple-400">AI</span>
                </div>
                <p className="text-xs text-[var(--secondary-text)]">Arguing AGAINST the motion</p>
              </div>
            </div>

            {/* Live Waveform */}
            <div className="flex items-center justify-center gap-[2px] h-12 mb-6">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-full bg-gradient-to-t from-blue-500/30 to-purple-500/30"
                  animate={{ height: [4, Math.random() * 32 + 8, 4] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.04 }}
                />
              ))}
            </div>

            {/* Timer */}
            <div className="flex items-center justify-center gap-3">
              <div className="text-3xl font-bold text-[var(--primary-text)] font-mono">04:32</div>
              <div className="text-xs text-[var(--secondary-text)]">remaining</div>
            </div>
          </motion.div>

          {/* Right - Debate Phases */}
          <div className="flex flex-col gap-4">
            {DebatePhases.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 group hover:border-white/[0.12] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${phase.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <phase.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-bold text-[var(--primary-text)]">{phase.phase}</span>
                      <span className="text-xs text-[var(--muted-text)] font-mono">{phase.time}</span>
                    </div>
                    <p className="text-xs text-[var(--secondary-text)]">{phase.description}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${phase.color}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Topics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-sm font-medium text-[var(--muted-text)] uppercase tracking-wider mb-6">Featured Debate Topics</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DebateTopics.map((topic, i) => (
              <motion.div
                key={topic}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 cursor-pointer group hover:border-purple-500/20 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <LucideSwords className="w-4 h-4 text-purple-400" />
                  </div>
                  <p className="text-sm text-[var(--secondary-text)] leading-relaxed group-hover:text-[var(--primary-text)] transition-colors">
                    {topic}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-3 text-xs text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Start Debate <LucideArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold"
            >
              Enter Debate Arena
              <LucideArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
