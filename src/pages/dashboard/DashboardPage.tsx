import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucideTrendingUp, 
  LucideMic2, 
  LucideZap, 
  LucideUsers,
  LucideChevronRight,
  LucideMoreHorizontal
} from "lucide-react";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  AreaChart,
  Area
} from "recharts";

const data = [
  { name: "Mon", score: 65 },
  { name: "Tue", score: 72 },
  { name: "Wed", score: 68 },
  { name: "Thu", score: 85 },
  { name: "Fri", score: 81 },
  { name: "Sat", score: 92 },
  { name: "Sun", score: 88 },
];

const stats = [
  { label: "Placement Readiness", value: "72%", trend: "+5%", icon: LucideTrendingUp, color: "text-[var(--primary)]" },
  { label: "Confidence Score", value: "88/100", trend: "+12%", icon: LucideZap, color: "text-[var(--accent-cyan)]" },
  { label: "Speaking Fluency", value: "92%", trend: "+2%", icon: LucideMic2, color: "text-blue-500" },
  { label: "GD Performance", value: "68%", trend: "-3%", icon: LucideUsers, color: "text-purple-500" },
];

export default function DashboardPage() {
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
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--heading)]">Good morning, Durga</h1>
        <p className="text-base text-[var(--secondary-text)] leading-relaxed">Here's what's happening with your interview preparation journey today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl bg-[rgba(6,83,197,0.08)] dark:bg-[rgba(6,83,197,0.12)] flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${stat.trend.startsWith("+") ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                  {stat.trend}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold tracking-tight text-[var(--primary-text)]">{stat.value}</span>
                <span className="text-xs text-[var(--secondary-text)] uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 min-w-0"
        >
          <GlassCard className="h-full flex flex-col gap-6 min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold tracking-tight text-[var(--card-title)]">Performance Overview</h3>
                <p className="text-sm text-[var(--secondary-text)]">Your speaking clarity and confidence over the last 7 days.</p>
              </div>
              <PremiumButton variant="ghost" className="p-2 text-[var(--primary-text)]">
                <LucideMoreHorizontal className="w-5 h-5" />
              </PremiumButton>
            </div>
            <div ref={containerRef} className="h-[300px] w-full min-w-0 overflow-hidden relative">
              {dimensions.width > 0 && dimensions.height > 0 ? (
                <AreaChart width={dimensions.width} height={dimensions.height} data={data}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0653C5" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: "#94A3B8" }}
                    dy={10}
                  />
                  <YAxis 
                    hide 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "rgba(2,6,14,0.9)", 
                      borderRadius: "16px", 
                      border: "1px solid rgba(6,83,197,0.2)",
                      backdropFilter: "blur(20px)"
                    }}
                    itemStyle={{ color: "#FFFFFF", fontSize: "12px" }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#0653C5" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/5 dark:bg-white/5 rounded-2xl animate-pulse">
                  <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-2" />
                  <span className="text-xs text-[var(--secondary-text)]">Loading chart...</span>
                </div>
              )}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="h-full flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-tight text-[var(--card-title)]">Recent Sessions</h3>
              <button className="text-sm font-medium text-[var(--primary)] hover:underline">View All</button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { title: "Senior Frontend Dev", company: "Google", date: "2h ago", score: "92" },
                { title: "Product Manager", company: "Meta", date: "Yesterday", score: "78" },
                { title: "System Design", company: "Amazon", date: "3 days ago", score: "85" },
              ].map((session, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--hover)] transition-colors group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center font-bold text-[var(--primary)]">
                    {session.score}
                  </div>
                  <div className="flex-1 flex flex-col">
                    <span className="text-sm font-bold text-[var(--primary-text)]">{session.title}</span>
                    <span className="text-xs text-[var(--secondary-text)]">{session.company} • {session.date}</span>
                  </div>
                  <LucideChevronRight className="w-5 h-5 text-[var(--secondary-text)] group-hover:text-[var(--primary)] transition-colors" />
                </div>
              ))}
            </div>
            <PremiumButton variant="primary" className="w-full mt-2">
              Start New Interview
            </PremiumButton>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
