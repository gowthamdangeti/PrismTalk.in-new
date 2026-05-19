import { motion } from "framer-motion";
import { LucideTimer, LucideAlertTriangle, LucideHeartPulse, LucideGauge } from "lucide-react";

const PressureStages = [
  {
    level: "Calm",
    time: "0:00",
    stress: 15,
    color: "from-emerald-400 to-green-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    description: "Standard interview pace",
  },
  {
    level: "Moderate",
    time: "2:30",
    stress: 45,
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    description: "Follow-up questions begin",
  },
  {
    level: "High",
    time: "5:00",
    stress: 75,
    color: "from-orange-400 to-red-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    description: "Rapid-fire questioning",
  },
  {
    level: "Extreme",
    time: "7:30",
    stress: 95,
    color: "from-red-500 to-rose-600",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
    description: "Maximum pressure scenario",
  },
];

const StressMeter = ({ value }: { value: number }) => {
  const getColor = (v: number) => {
    if (v < 30) return "from-emerald-400 to-green-500";
    if (v < 60) return "from-yellow-400 to-amber-500";
    if (v < 80) return "from-orange-400 to-red-500";
    return "from-red-500 to-rose-600";
  };

  return (
    <div className="relative w-full h-3 rounded-full bg-[var(--border)] overflow-hidden">
      <motion.div
        className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${getColor(value)}`}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      {/* Pulse effect */}
      <motion.div
        className="absolute inset-y-0 right-0 w-4 rounded-full bg-white/30"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ left: `${value}%`, transform: "translateX(-50%)" }}
      />
    </div>
  );
};

const CountdownTimer = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-[var(--danger)]/10 border border-[var(--danger)]/20 flex items-center justify-center">
          <LucideTimer className="w-7 h-7 text-[var(--danger)]" />
        </div>
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--danger)]"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>
      <div>
        <div className="text-2xl font-bold text-[var(--primary-text)] font-mono">04:32</div>
        <div className="text-xs text-[var(--secondary-text)]">Remaining</div>
      </div>
    </div>
  );
};

export const PressureSimulation = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px]" />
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
            <LucideAlertTriangle className="w-4 h-4 text-[var(--danger)]" />
            Pressure Simulation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center"
          >
            Build Real
            <br />
            <span className="gradient-text">Resilience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            Experience escalating pressure scenarios that mirror real high-stakes interviews. Train your mind to perform under stress.
          </motion.p>
        </div>

        {/* Main Pressure Display */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left - Pressure Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-[var(--primary-text)] mb-1">Stress Level</h3>
                <p className="text-sm text-[var(--secondary-text)]">Real-time pressure indicator</p>
              </div>
              <CountdownTimer />
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-[var(--secondary-text)]">Current Stress</span>
                <span className="text-sm font-bold text-[var(--danger)]">75%</span>
              </div>
              <StressMeter value={75} />
            </div>

            {/* Heart Rate */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--danger)]/5 border border-[var(--danger)]/10">
              <LucideHeartPulse className="w-6 h-6 text-[var(--danger)]" />
              <div>
                <div className="text-sm font-semibold text-[var(--primary-text)]">Elevated Heart Rate Detected</div>
                <div className="text-xs text-[var(--secondary-text)]">AI adjusting difficulty based on biometric signals</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Pressure Stages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
          >
            {PressureStages.map((stage, i) => (
              <motion.div
                key={stage.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-2xl p-5 ${stage.borderColor} relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${stage.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="relative z-10 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${stage.bgColor} flex items-center justify-center shrink-0`}>
                    <LucideGauge className={`w-6 h-6 bg-gradient-to-r ${stage.color} bg-clip-text`} style={{ color: 'transparent' }} />
                    <span className={`text-lg font-bold bg-gradient-to-r ${stage.color} bg-clip-text text-transparent absolute`}>
                      {stage.stress}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-bold text-[var(--primary-text)]">{stage.level}</span>
                      <span className="text-xs text-[var(--muted-text)] font-mono">{stage.time}</span>
                    </div>
                    <p className="text-xs text-[var(--secondary-text)]">{stage.description}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stage.color}`} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
