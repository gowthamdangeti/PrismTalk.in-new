import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  LucideMic2, 
  LucideUsers, 
  LucideLineChart, 
  LucidePlayCircle, 
  LucideShieldCheck,
  LucideStar,
  LucideBrain,
  LucideMemoryStick
} from "lucide-react";

const features = [
  {
    title: "Mock Interview AI",
    description: "Realistic voice-driven simulations with industry-specific AI interviewers.",
    icon: LucideMic2,
    color: "text-primary",
  },
  {
    title: "GD Simulator",
    description: "Multi-bot group discussion simulations to master group dynamics.",
    icon: LucideUsers,
    color: "text-voice",
  },
  {
    title: "Replay AI Coach",
    description: "Cinematic playback of your sessions with frame-by-frame AI feedback.",
    icon: LucidePlayCircle,
    color: "text-purple-500",
  },
  {
    title: "Placement Readiness",
    description: "Detailed analytics on your confidence, clarity, and technical scores.",
    icon: LucideLineChart,
    color: "text-blue-500",
  },
  {
    title: "Pressure Mode",
    description: "Simulate high-stakes environments with stress-inducing AI personas.",
    icon: LucideShieldCheck,
    color: "text-red-500",
  },
  {
    title: "STAR Method AI",
    description: "Learn the perfect STAR structure with AI-guided practice sessions.",
    icon: LucideStar,
    color: "text-yellow-500",
  },
  {
    title: "AI Doubt Generator",
    description: "Challenge yourself with AI-generated counter-arguments and tough questions.",
    icon: LucideBrain,
    color: "text-indigo-500",
  },
  {
    title: "Interview Memory Engine",
    description: "AI remembers your past answers to provide personalized improvement paths.",
    icon: LucideMemoryStick,
    color: "text-cyan-500",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-[var(--primary)] via-[var(--accent-cyan)] to-white bg-clip-text text-transparent">
              Core Capabilities
            </span>
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Everything you need to <br />
            <span className="text-[var(--text-secondary)]">ace the big day.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <GlassCard className="h-full flex flex-col gap-4 group cursor-pointer">
                <div className={`w-12 h-12 rounded-2xl bg-[rgba(6,83,197,0.08)] dark:bg-[rgba(6,83,197,0.12)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
