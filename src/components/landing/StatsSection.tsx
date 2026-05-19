import { motion } from "framer-motion";
import { LucideUsers, LucideTrophy, LucideZap, LucideTarget } from "lucide-react";

const stats = [
  {
    value: "50K+",
    label: "Interviews Completed",
    icon: LucideUsers,
    color: "from-blue-500 to-cyan-500",
  },
  {
    value: "94%",
    label: "Placement Success Rate",
    icon: LucideTrophy,
    color: "from-amber-500 to-orange-500",
  },
  {
    value: "3x",
    label: "Faster Improvement",
    icon: LucideZap,
    color: "from-purple-500 to-pink-500",
  },
  {
    value: "4.9",
    label: "User Satisfaction",
    icon: LucideTarget,
    color: "from-emerald-500 to-teal-500",
  },
];

export const StatsSection = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/5 via-transparent to-[var(--accent-cyan)]/5 dark:from-[var(--primary)]/10 dark:via-transparent dark:to-[var(--accent-cyan)]/10" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center group"
            >
              <div className="glass rounded-3xl p-8 transition-all duration-500 hover:border-[var(--primary)]/20">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-[var(--primary-text)] mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-sm text-[var(--secondary-text)] font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
