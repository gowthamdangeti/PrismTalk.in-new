import { motion } from "framer-motion";
import { 
  LucideMic2, LucideZap, LucideUsers, LucideBrain, 
  LucideTarget, LucideArrowRight, LucideSparkles, LucideFlame,
  LucideBarChart3, LucideShieldAlert, LucideSwords, LucideActivity,
  LucideAlertTriangle, LucideClock, LucideBuilding2, LucideMessageSquare,
  LucideAward, LucideStar, LucideTrophy, LucideFlame as LucideFire
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

const userStats = {
  level: 24,
  xp: 2450,
  xpToNext: 3000,
  rank: "AI Commander",
  streak: 12,
  totalInterviews: 156,
  badges: 8,
};

const ScoreRing = ({ value, size = 80, strokeWidth = 6, label, sublabel, color }: { value: number; size?: number; strokeWidth?: number; label: string; sublabel?: string; color: string }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 300);
    return () => clearTimeout(timer);
  }, [value]);

  const offset = circumference - (animatedValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border)" strokeWidth={strokeWidth} />
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius} fill="none"
            stroke={color} strokeWidth={strokeWidth}
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-[var(--primary-text)]">{animatedValue}</span>
        </div>
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-[var(--primary-text)]">{label}</div>
        {sublabel && <div className="text-xs font-medium text-[var(--secondary-text)] mt-0.5">{sublabel}</div>}
      </div>
    </div>
  );
};

const WaveformMini = () => (
  <div className="flex items-center gap-[2px] h-10">
    {Array.from({ length: 24 }).map((_, i) => (
      <motion.div
        key={i}
        className="w-[3px] rounded-full"
        style={{ background: `linear-gradient(to top, var(--primary), var(--accent-cyan))` }}
        animate={{ height: [4, Math.random() * 28 + 8, 4] }}
        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.04, ease: "easeInOut" }}
      />
    ))}
  </div>
);

const aiModes = [
  { icon: LucideShieldAlert, label: "Pressure Mode", href: "/pressure-mode", desc: "High-stress simulation", gradient: "from-red-500 to-orange-500", bg: "bg-red-500/10", tag: "Intense", glow: "glow-red" },
  { icon: LucideFlame, label: "Toxic Interviewer", href: "/toxic-interviewer", desc: "Aggressive AI persona", gradient: "from-purple-500 to-pink-500", bg: "bg-purple-500/10", tag: "Hard", glow: "glow-purple" },
  { icon: LucideActivity, label: "Chaos Mode", href: "/chaos-mode", desc: "Unpredictable environment", gradient: "from-amber-500 to-yellow-500", bg: "bg-amber-500/10", tag: "Extreme", glow: "glow-amber" },
  { icon: LucideSwords, label: "Battle Mode", href: "/battle-mode", desc: "Compete vs others", gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10", tag: "PvP", glow: "glow-blue" },
  { icon: LucideBrain, label: "Debate Duel", href: "/debate-duel", desc: "AI argumentation", gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10", tag: "Logic", glow: "glow-emerald" },
  { icon: LucideMessageSquare, label: "Trap Questions", href: "/trap-questions", desc: "Misleading scenarios", gradient: "from-rose-500 to-red-500", bg: "bg-rose-500/10", tag: "Tricky", glow: "glow-rose" },
];

const intelligenceCards = [
  { icon: LucideTarget, label: "Memory Engine", href: "/memory-engine", desc: "AI remembers your patterns", gradient: "from-violet-500 to-purple-500", glow: "glow-violet" },
  { icon: LucideAlertTriangle, label: "Confidence Tracker", href: "/confidence-tracker", desc: "Panic & hesitation analysis", gradient: "from-orange-500 to-amber-500", glow: "glow-orange" },
  { icon: LucideClock, label: "Silence Detector", href: "/silence-detector", desc: "Pause & recovery tracking", gradient: "from-cyan-500 to-blue-500", glow: "glow-cyan" },
  { icon: LucideSparkles, label: "Personality AI", href: "/personality-switcher", desc: "Dynamic interviewer behavior", gradient: "from-pink-500 to-rose-500", glow: "glow-pink" },
  { icon: LucideBuilding2, label: "Company Modes", href: "/company-modes", desc: "Google, Amazon, Meta & more", gradient: "from-indigo-500 to-blue-500", glow: "glow-indigo" },
];

const dailyChallenges = [
  { title: "Speed Round", desc: "Answer 10 questions in 5 minutes", xp: 150, difficulty: "Medium" },
  { title: "No Fillers", desc: "Complete interview without 'um' or 'uh'", xp: 200, difficulty: "Hard" },
  { title: "STAR Master", desc: "Use STAR method in every answer", xp: 100, difficulty: "Easy" },
];

const achievements = [
  { icon: LucideAward, label: "First Blood", desc: "Complete first interview", earned: true },
  { icon: LucideStar, label: "5-Day Streak", desc: "Practice 5 days in a row", earned: true },
  { icon: LucideTrophy, label: "Top 10%", desc: "Rank in top percentile", earned: false },
  { icon: LucideFire, label: "Fire Starter", desc: "Complete 50 interviews", earned: true },
];

const SectionHeader = ({ icon: Icon, title, subtitle }: { icon: any; title: string; subtitle?: string }) => (
  <div className="flex items-center gap-3 mb-5">
    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--hover)" }}>
      <Icon className="w-4 h-4 text-[var(--primary)]" />
    </div>
    <div>
      <h3 className="text-base font-bold text-[var(--primary-text)] tracking-tight">{title}</h3>
      {subtitle && <p className="text-xs text-[var(--muted-text)] mt-0.5">{subtitle}</p>}
    </div>
    <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4" />
  </div>
);

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = currentTime.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const displayName = user?.full_name || user?.email?.split('@')[0] || 'Commander';
  const xpProgress = (userStats.xp / userStats.xpToNext) * 100;

  return (
    <div className="relative flex flex-col gap-8">
      {/* Ambient Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[var(--primary)]/5 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-[var(--accent-cyan)]/5 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-purple-500/5 blur-[100px]" />
      </div>

      {/* Header with XP Bar */}
      <div className="flex flex-col gap-4">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold text-[var(--heading)] tracking-tight">
          {greeting}, <span className="gradient-text">{displayName}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-sm font-medium text-[var(--secondary-text)]">
          Ready for your next interview session • {currentTime.toLocaleTimeString()}
        </motion.p>
        
        {/* XP Bar */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center shadow-lg" style={{ boxShadow: "0 4px 16px rgba(59,130,246,0.3)" }}>
              <span className="text-sm font-bold text-white">{userStats.level}</span>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[var(--primary-text)]">{userStats.rank}</div>
              <div className="text-xs font-medium text-[var(--secondary-text)]">{userStats.xp.toLocaleString()} / {userStats.xpToNext.toLocaleString()} XP</div>
            </div>
          </div>
          <div className="flex-1 min-w-[120px] h-2.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--primary), var(--accent-cyan))", boxShadow: "0 0 12px rgba(59,130,246,0.4)" }}
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 shrink-0">
            <LucideFire className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-bold text-orange-400">{userStats.streak}</span>
          </div>
        </motion.div>
      </div>

      {/* Score Rings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <SectionHeader icon={LucideBarChart3} title="Performance Metrics" subtitle="Your AI interview scores" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            { value: 87, label: "Confidence", sublabel: "+12%", color: "#3B82F6" },
            { value: 92, label: "Clarity", sublabel: "Excellent", color: "#8B5CF6" },
            { value: 78, label: "Charisma", sublabel: "Improving", color: "#F59E0B" },
            { value: 85, label: "Presence", sublabel: "Strong", color: "#10B981" },
            { value: 94, label: "STAR", sublabel: "Mastered", color: "#06B6D4" },
          ].map((score) => (
            <div key={score.label} className="glass-card rounded-2xl p-5 flex flex-col items-center hover:scale-[1.02] transition-transform duration-300">
              <ScoreRing value={score.value} size={68} strokeWidth={5} label={score.label} sublabel={score.sublabel} color={score.color} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Start */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <SectionHeader icon={LucideZap} title="Quick Start" subtitle="Jump into an interview session" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: LucideMic2, label: "HR Interview", href: "/mock-interview", gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10", glow: "glow-blue" },
            { icon: LucideBrain, label: "Technical", href: "/mock-interview", gradient: "from-purple-500 to-pink-500", bg: "bg-purple-500/10", glow: "glow-purple" },
            { icon: LucideUsers, label: "Manager Round", href: "/mock-interview", gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10", glow: "glow-emerald" },
            { icon: LucideBuilding2, label: "Company Mode", href: "/company-modes", gradient: "from-amber-500 to-orange-500", bg: "bg-amber-500/10", glow: "glow-amber" },
          ].map((action, i) => (
            <Link key={action.label} to={action.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`glass-card rounded-2xl p-5 cursor-pointer group relative overflow-hidden ${action.glow} hover:shadow-xl transition-all duration-300`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                    <action.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-sm font-bold text-[var(--primary-text)]">{action.label}</div>
                  <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-[var(--primary)] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Start Session <LucideArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* AI Interview Modes */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <SectionHeader icon={LucideSparkles} title="AI Interview Modes" subtitle="Specialized training scenarios" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {aiModes.map((mode, i) => (
            <Link key={mode.label} to={mode.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className={`glass-card rounded-2xl p-5 cursor-pointer group relative overflow-hidden ${mode.glow} hover:shadow-xl transition-all duration-300`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-[0.1] transition-opacity duration-300`} />
                <div className={`absolute -top-8 -right-8 w-16 h-16 rounded-full bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                      <mode.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--muted-text)]">{mode.tag}</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--primary-text)]">{mode.label}</div>
                  <div className="text-xs font-medium text-[var(--secondary-text)] mt-1">{mode.desc}</div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Intelligence & Challenges Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Intelligence Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <SectionHeader icon={LucideTarget} title="AI Intelligence" subtitle="Advanced analysis engines" />
          <div className="flex flex-col gap-3">
            {intelligenceCards.map((card, i) => (
              <Link key={card.label} to={card.href}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  whileHover={{ x: 6 }}
                  className={`glass-card rounded-xl p-4 cursor-pointer group relative overflow-hidden ${card.glow} hover:shadow-lg transition-all duration-300`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300`} />
                  <div className="relative z-10 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[var(--primary-text)] truncate">{card.label}</div>
                      <div className="text-xs font-medium text-[var(--secondary-text)] truncate mt-0.5">{card.desc}</div>
                    </div>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] transition-all duration-300">
                      <LucideArrowRight className="w-4 h-4 text-[var(--muted-text)] group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Daily Challenges */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <LucideZap className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-base font-bold text-[var(--primary-text)]">Daily Challenges</h3>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Resets in 4h 23m</span>
            </div>
            <div className="flex flex-col gap-3">
              {dailyChallenges.map((challenge, i) => (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/30 transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <LucideZap className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-[var(--primary-text)] truncate">{challenge.title}</div>
                    <div className="text-xs font-medium text-[var(--secondary-text)] truncate mt-0.5">{challenge.desc}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-amber-400">+{challenge.xp} XP</div>
                    <div className={`text-[10px] font-bold mt-0.5 px-2 py-0.5 rounded-full ${
                      challenge.difficulty === "Hard" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                      challenge.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                      "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}>{challenge.difficulty}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
                  <LucideTrophy className="w-4 h-4 text-[var(--primary)]" />
                </div>
                <h3 className="text-base font-bold text-[var(--primary-text)]">Achievements</h3>
              </div>
              <span className="text-xs font-semibold text-[var(--muted-text)]">{achievements.filter(a => a.earned).length}/{achievements.length}</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {achievements.map((badge, i) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                    badge.earned
                      ? "bg-[var(--primary)]/10 border border-[var(--primary)]/20 hover:scale-105"
                      : "bg-[var(--surface)] border border-[var(--border)] opacity-40 hover:opacity-60"
                  }`}
                >
                  <badge.icon className={`w-6 h-6 ${badge.earned ? "text-[var(--primary)]" : "text-[var(--muted-text)]"}`} />
                  <span className="text-[10px] font-semibold text-center text-[var(--secondary-text)] leading-tight">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Live Activity & Stats */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Live Activity */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--success)]" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-[var(--success)] animate-ping" />
              </div>
              <h3 className="text-base font-bold text-[var(--primary-text)]">Live Activity</h3>
            </div>
          </div>
          <WaveformMini />
          <div className="mt-5 flex items-center justify-between text-xs font-medium">
            <span className="text-[var(--secondary-text)]">AI Interviewer Active</span>
            <span className="text-[var(--success)] font-bold">Ready</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: "Interviews", value: userStats.totalInterviews },
              { label: "Avg Score", value: "87%" },
              { label: "Best Streak", value: "15" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <div className="text-base font-bold text-[var(--primary-text)]">{stat.value}</div>
                <div className="text-[10px] font-medium text-[var(--muted-text)] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-[var(--primary-text)]">Weekly Progress</h3>
              <p className="text-xs font-medium text-[var(--muted-text)] mt-1">Interview sessions this week</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
              <LucideBarChart3 className="w-4 h-4 text-[var(--muted-text)]" />
              <span className="text-xs font-semibold text-[var(--secondary-text)]">This Week</span>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-4">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const heights = [60, 80, 45, 90, 70, 95, 85];
              const isToday = i === new Date().getDay() - 1 || (new Date().getDay() === 0 && i === 6);
              return (
                <div key={day} className="flex flex-col items-center gap-3">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heights[i]}%` }}
                    transition={{ delay: 0.9 + i * 0.05, duration: 0.8, ease: "easeOut" }}
                    className={`w-full rounded-xl ${
                      isToday
                        ? "bg-gradient-to-t from-[var(--primary)] to-[var(--accent-cyan)]"
                        : "bg-[var(--border)]"
                    }`}
                    style={{
                      minHeight: 24,
                      ...(isToday ? { boxShadow: "0 4px 16px rgba(59,130,246,0.3)" } : {}),
                    }}
                  />
                  <span className={`text-xs font-semibold ${isToday ? "text-[var(--primary)]" : "text-[var(--muted-text)]"}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
