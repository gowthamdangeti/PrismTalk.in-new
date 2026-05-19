import { motion } from "framer-motion";
import { LucideUsers, LucideShieldAlert, LucideMessageSquare, LucideSwords, LucideZap, LucideArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const modes = [
  {
    title: "HR Interview",
    description: "Standard behavioral and cultural fit interviews with professional AI recruiters.",
    icon: LucideUsers,
    gradient: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    tag: "Most Popular",
    tagColor: "bg-blue-500/10 text-blue-400",
  },
  {
    title: "Toxic Interviewer",
    description: "High-pressure scenario with aggressive questioning to build resilience.",
    icon: LucideShieldAlert,
    gradient: "from-red-500/20 to-orange-500/20",
    border: "border-red-500/20",
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
    tag: "Advanced",
    tagColor: "bg-red-500/10 text-red-400",
  },
  {
    title: "GD Simulator",
    description: "Multi-bot group discussion with dynamic participant behaviors.",
    icon: LucideMessageSquare,
    gradient: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/20",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
    tag: "Team Skill",
    tagColor: "bg-purple-500/10 text-purple-400",
  },
  {
    title: "Battle Mode",
    description: "Competitive interview simulation against other candidates in real-time.",
    icon: LucideSwords,
    gradient: "from-amber-500/20 to-yellow-500/20",
    border: "border-amber-500/20",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    tag: "Competitive",
    tagColor: "bg-amber-500/10 text-amber-400",
  },
  {
    title: "Cold Start",
    description: "Zero-preparation interviews that test your ability to think on your feet.",
    icon: LucideZap,
    gradient: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    tag: "Challenge",
    tagColor: "bg-emerald-500/10 text-emerald-400",
  },
];

export const InterviewModes = () => {
  return (
    <section id="modes" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] opacity-10 dark:opacity-5" style={{ background: "var(--primary)" }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-[var(--secondary-text)]"
          >
            <LucideZap className="w-4 h-4 text-[var(--primary)]" />
            Interview Modes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-[var(--heading)]"
          >
            Choose Your
            <br />
            <span className="gradient-text">Challenge</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[var(--secondary-text)] max-w-2xl text-center font-light"
          >
            Each mode is designed to test different aspects of your interview readiness. Pick your battleground.
          </motion.p>
        </div>

        {/* Mode Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modes.map((mode, i) => (
            <motion.div
              key={mode.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Link to="/login" className="block h-full">
                <div className={`glass rounded-3xl p-8 h-full relative overflow-hidden transition-all duration-500 hover:border-[var(--primary)]/20`}>
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col gap-5">
                    {/* Icon + Tag */}
                    <div className="flex items-start justify-between">
                      <div className={`w-14 h-14 rounded-2xl ${mode.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <mode.icon className={`w-7 h-7 ${mode.iconColor}`} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${mode.tagColor}`}>
                        {mode.tag}
                      </span>
                    </div>

                    {/* Title + Description */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl font-bold text-[var(--primary-text)] group-hover:text-[var(--primary)] transition-colors">
                        {mode.title}
                      </h3>
                      <p className="text-sm text-[var(--secondary-text)] leading-relaxed">
                        {mode.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      Start Mode
                      <LucideArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
