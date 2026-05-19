import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucideTrendingUp, 
  LucideTarget, 
  LucideBookOpen,
  LucideUsers,
  LucideAward,
  LucideCheckCircle,
  LucideXCircle
} from "lucide-react";
import { 
  RadialBarChart, 
  RadialBar, 
  PolarAngleAxis,
  PolarRadiusAxis
} from "recharts";

const skillData = [
  { name: "Technical", value: 85, fullMark: 100 },
  { name: "Communication", value: 92, fullMark: 100 },
  { name: "Problem Solving", value: 78, fullMark: 100 },
  { name: "Leadership", value: 70, fullMark: 100 },
  { name: "Teamwork", value: 88, fullMark: 100 },
];

const weaknesses = [
  { skill: "System Design", gap: "15%", action: "Complete 5 system design mock interviews" },
  { skill: "Behavioral Questions", gap: "12%", action: "Practice STAR method with 20 scenarios" },
  { skill: "Technical Depth", gap: "10%", action: "Review core concepts and do deep dives" },
];

const peerComparison = [
  { metric: "You", value: 72 },
  { metric: "Top 10%", value: 85 },
  { metric: "Average", value: 55 },
];

export default function PlacementReadinessPage() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setDimensions({ width, height });
        }
      }
    });

    resizeObserver.observe(containerRef.current);

    // Initial measurement
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setDimensions({ width: rect.width, height: rect.height });
    }

    return () => resizeObserver.disconnect();
  }, [mounted]);

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Placement Readiness</h1>
          <p className="text-[var(--text-secondary)]">Track your progress and identify areas for improvement</p>
        </div>
        <PremiumButton variant="primary">
          <LucideTarget className="w-4 h-4" /> Set New Goals
        </PremiumButton>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 min-w-0">
        <div className="lg:col-span-2 flex flex-col gap-6 min-w-0">
          <GlassCard className="flex flex-col gap-6 min-w-0" hover={false}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LucideTrendingUp className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Overall Readiness Score</h3>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Last updated: Today
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 min-w-0">
              <div ref={containerRef} className="relative w-full max-w-[260px] aspect-square sm:w-[260px] sm:h-[260px] md:w-[300px] md:h-[300px] min-w-0 flex-shrink-0">
                {dimensions.width > 0 && dimensions.height > 0 ? (
                  <RadialBarChart width={dimensions.width} height={dimensions.height} cx="50%" cy="50%" innerRadius="60%" outerRadius="80%" data={[{ value: 72 }]} startAngle={90} endAngle={-270}>
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <PolarRadiusAxis tick={false} axisLine={false} />
                    <RadialBar 
                      dataKey="value" 
                      cornerRadius={10}
                      fill="url(#gradient)"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0653C5" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>
                  </RadialBarChart>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900/5 dark:bg-white/5 rounded-full animate-pulse">
                    <span className="text-xs text-[var(--text-secondary)]">Loading...</span>
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl md:text-5xl font-bold gradient-text">72%</span>
                  <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider mt-1">Ready</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-4">
                <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <LucideCheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-bold text-green-500">Strengths</span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    Excellent communication skills and strong technical foundation. Your mock interview scores have improved by 15% this month.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <LucideXCircle className="w-5 h-5 text-orange-500" />
                    <span className="font-bold text-orange-500">Focus Areas</span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    System design and behavioral responses need more practice. Complete the recommended challenges to improve.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-6" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideBookOpen className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Skill Analysis</h3>
            </div>

            <div className="space-y-4">
              {skillData.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>{skill.name}</span>
                    <span className={skill.value >= 80 ? "text-[var(--success)]" : skill.value >= 60 ? "text-yellow-500" : "text-[var(--danger)]"}>
                      {skill.value}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[rgba(6,83,197,0.1)] dark:bg-[rgba(6,83,197,0.15)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className={`h-full ${skill.value >= 80 ? "bg-[var(--success)]" : skill.value >= 60 ? "bg-yellow-500" : "bg-[var(--danger)]"}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex flex-col gap-6" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideXCircle className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Weakness Tracking</h3>
            </div>

            <div className="flex flex-col gap-4">
              {weaknesses.map((weakness, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-2xl bg-[rgba(6,83,197,0.05)] dark:bg-[rgba(6,83,197,0.08)] border border-[var(--border)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm">{weakness.skill}</span>
                    <span className="text-xs font-bold text-[var(--danger)]">{weakness.gap} gap</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {weakness.action}
                  </p>
                </motion.div>
              ))}
            </div>

            <PremiumButton variant="primary" className="w-full text-sm">
              View Improvement Plan
            </PremiumButton>
          </GlassCard>

          <GlassCard className="flex flex-col gap-6" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideUsers className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Peer Comparison</h3>
            </div>

            <div className="space-y-4">
              {peerComparison.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className={item.metric === "You" ? "text-[var(--primary)]" : "text-[var(--secondary-text)]"}>
                      {item.metric}
                    </span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-[rgba(6,83,197,0.1)] dark:bg-[rgba(6,83,197,0.15)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className={`h-full ${item.metric === "You" ? "bg-[var(--primary)]" : "bg-zinc-400"}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent-cyan)]/10 border border-[var(--primary)]/20">
              <div className="flex items-center gap-2 mb-2">
                <LucideAward className="w-5 h-5 text-primary" />
                <span className="font-bold text-sm">AI Recommendation</span>
              </div>
              <p className="text-xs leading-relaxed">
                "You're in the top 25% of your peers. Focus on system design to break into the top 10%."
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
