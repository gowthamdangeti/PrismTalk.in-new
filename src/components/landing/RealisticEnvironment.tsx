import { motion } from "framer-motion";
import { LucideBot, LucideUser, LucideMic, LucideBrain, LucideActivity, LucideMessageSquare } from "lucide-react";

const WaveformVisualization = () => (
  <div className="flex items-center gap-[2px] h-12">
    {Array.from({ length: 40 }).map((_, i) => (
      <motion.div
        key={i}
        className="flex-1 rounded-full bg-gradient-to-t from-[var(--primary)] to-[var(--accent-cyan)]"
        animate={{
          height: [4, Math.random() * 36 + 8, 4],
        }}
        transition={{
          duration: 0.8 + Math.random() * 0.4,
          repeat: Infinity,
          delay: i * 0.03,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

const TypingIndicator = () => (
  <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-[var(--primary)]/5 border border-[var(--primary)]/10 w-fit">
    <motion.div
      className="w-2 h-2 rounded-full bg-[var(--primary)]"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
    />
    <motion.div
      className="w-2 h-2 rounded-full bg-[var(--primary)]"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
    />
    <motion.div
      className="w-2 h-2 rounded-full bg-[var(--primary)]"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
    />
    <span className="text-xs text-[var(--secondary-text)] ml-2">AI is thinking...</span>
  </div>
);

const ResponsePulse = () => (
  <motion.div
    className="relative w-12 h-12 rounded-full bg-[var(--success)]/10 flex items-center justify-center"
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    <div className="absolute inset-0 rounded-full bg-[var(--success)]/10 pulse-ring" />
    <LucideMic className="w-5 h-5 text-[var(--success)]" />
  </motion.div>
);

export const RealisticEnvironment = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 dark:opacity-5" style={{ background: "var(--primary)" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 dark:opacity-5" style={{ background: "var(--accent-cyan)" }} />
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
            <LucideMessageSquare className="w-4 h-4 text-[var(--primary)]" />
            Live Environment
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-[var(--heading)]"
          >
            Feels Like a
            <br />
            <span className="gradient-text">Real Interview</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            Every detail is crafted to simulate a real interview experience. From AI thinking states to live waveforms.
          </motion.p>
        </div>

        {/* Interview Simulation UI */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-3xl p-8 max-w-4xl mx-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-[var(--border)]">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
                    <LucideBot className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[var(--success)] border-2 border-[var(--card)]" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--primary-text)]">AI Interviewer</div>
                  <div className="text-xs text-[var(--success)] flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
                    Active
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ResponsePulse />
              <div className="text-xs text-[var(--secondary-text)]">Your turn to speak</div>
            </div>
          </div>

          {/* Waveform */}
          <div className="mb-8">
            <WaveformVisualization />
          </div>

          {/* Conversation */}
          <div className="space-y-6 mb-8">
            {/* AI Question */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center shrink-0 mt-1">
                <LucideBot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="p-4 rounded-2xl rounded-tl-sm bg-[var(--primary)]/5 border border-[var(--primary)]/10">
                  <p className="text-sm text-[var(--primary-text)] leading-relaxed">
                    "Describe a time when you had to work under a tight deadline. How did you prioritize your tasks?"
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-2 ml-2">
                  <LucideBrain className="w-3 h-3 text-[var(--muted-text)]" />
                  <span className="text-xs text-[var(--muted-text)]">Behavioral Question • STAR Format Expected</span>
                </div>
              </div>
            </motion.div>

            {/* User Response */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex gap-3 flex-row-reverse"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center shrink-0 mt-1">
                <LucideUser className="w-4 h-4 text-[var(--secondary-text)]" />
              </div>
              <div className="flex-1 flex flex-col items-end">
                <div className="p-4 rounded-2xl rounded-tr-sm bg-[var(--accent-cyan)]/5 border border-[var(--accent-cyan)]/10 max-w-[85%]">
                  <p className="text-sm text-[var(--primary-text)] leading-relaxed">
                    "In my previous role, we had a critical product launch with a 2-week deadline. I started by breaking down all tasks using the Eisenhower Matrix..."
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-2 mr-2">
                  <LucideActivity className="w-3 h-3 text-[var(--success)]" />
                  <span className="text-xs text-[var(--success)]">STAR Structure Detected</span>
                </div>
              </div>
            </motion.div>

            {/* AI Thinking */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center shrink-0">
                <LucideBot className="w-4 h-4 text-white" />
              </div>
              <TypingIndicator />
            </motion.div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--border)]">
            {[
              { label: "Response Time", value: "2.3s", icon: LucideActivity },
              { label: "Confidence", value: "87%", icon: LucideBrain },
              { label: "Structure", value: "STAR ✓", icon: LucideMessageSquare },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="text-center p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]"
              >
                <stat.icon className="w-4 h-4 text-[var(--primary)] mx-auto mb-1" />
                <div className="text-sm font-bold text-[var(--primary-text)]">{stat.value}</div>
                <div className="text-xs text-[var(--secondary-text)]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
