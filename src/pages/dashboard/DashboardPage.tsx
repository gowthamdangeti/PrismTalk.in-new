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

// XP and Gamification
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
        <div className="text-sm font-medium text-[var(--primary-text)]">{label}</div>
        {sublabel && <div className="text-xs text-[var(--secondary-text)]">{sublabel}</div>}
      </div>
    </div>
  );
};

const WaveformMini = () => (
  <div className="flex items-center gap-[2px] h-8">
    {Array.from({ length: 16 }).map((_, i) => (
      <motion.div
        key={i}
        className="w-[2px] rounded-full bg-gradient-to-t from-[var(--primary)]/40 to-[var(--accent-cyan)]/40"
        animate={{ height: [4, Math.random() * 20 + 8, 4] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
      />
    ))}
  </div>
);

// AI Mode Cards
const aiModes = [
  { icon: LucideShieldAlert, label: "Pressure Mode", href: "/pressure-mode", desc: "High-stress simulation", gradient: "from-red-500 to-orange-500", bg: "bg-red-500/10", tag: "Intense" },
  { icon: LucideFlame, label: "Toxic Interviewer", href: "/toxic-interviewer", desc: "Aggressive AI persona", gradient: "from-purple-500 to-pink-500", bg: "bg-purple-500/10", tag: "Hard" },
  { icon: LucideActivity, label: "Chaos Mode", href: "/chaos-mode", desc: "Unpredictable environment", gradient: "from-amber-500 to-yellow-500", bg: "bg-amber-500/10", tag: "Extreme" },
  { icon: LucideSwords, label: "Battle Mode", href: "/battle-mode", desc: "Compete vs others", gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10", tag: "PvP" },
  { icon: LucideBrain, label: "Debate Duel", href: "/debate-duel", desc: "AI argumentation", gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10", tag: "Logic" },
  { icon: LucideMessageSquare, label: "Trap Questions", href: "/trap-questions", desc: "Misleading scenarios", gradient: "from-rose-500 to-red-500", bg: "bg-rose-500/10", tag: "Tricky" },
];

// Intelligence Cards
const intelligenceCards = [
  { icon: LucideTarget, label: "Memory Engine", href: "/memory-engine", desc: "AI remembers your patterns", gradient: "from-violet-500 to-purple-500" },
  { icon: LucideAlertTriangle, label: "Confidence Tracker", href: "/confidence-tracker", desc: "Panic & hesitation analysis", gradient: "from-orange-500 to-amber-500" },
  { icon: LucideClock, label: "Silence Detector", href: "/silence-detector", desc: "Pause & recovery tracking", gradient: "from-cyan-500 to-blue-500" },
  { icon: LucideSparkles, label: "Personality AI", href: "/personality-switcher", desc: "Dynamic interviewer behavior", gradient: "from-pink-500 to-rose-500" },
  { icon: LucideBuilding2, label: "Company Modes", href: "/company-modes", desc: "Google, Amazon, Meta & more", gradient: "from-indigo-500 to-blue-500" },
];

// Daily Challenges
const dailyChallenges = [
  { title: "Speed Round", desc: "Answer 10 questions in 5 minutes", xp: 150, difficulty: "Medium" },
  { title: "No Fillers", desc: "Complete interview without 'um' or 'uh'", xp: 200, difficulty: "Hard" },
  { title: "STAR Master", desc: "Use STAR method in every answer", xp: 100, difficulty: "Easy" },
];

// Achievements
const achievements = [
  { icon: LucideAward, label: "First Blood", desc: "Complete first interview", earned: true },
  { icon: LucideStar, label: "5-Day Streak", desc: "Practice 5 days in a row", earned: true },
  { icon: LucideTrophy, label: "Top 10%", desc: "Rank in top percentile", earned: false },
  { icon: LucideFire, label: "Fire Starter", desc: "Complete 50 interviews", earned: true },
];

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const greeting = currentTime.getHours() < 12 ? "Good morning" : currentTime.getHours() < 18 ? "Good afternoon" : "Good evening";
  const xpProgress = (userStats.xp / userStats.xpToNext) * 100;

  return (
    <div className="flex flex-col gap-8">
      {/* Header with XP Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold text-[var(--primary-text)] tracking-tight">
            {greeting}, <span className="gradient-text">Commander</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-sm text-[var(--secondary-text)] mt-1">
            AI Interview Operating System • {currentTime.toLocaleTimeString()}
          </motion.p>
        </div>
        
        {/* XP Bar */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
              <span className="text-sm font-bold text-white">{userStats.level}</span>
            </div>
            <div>
              <div className="text-sm font-semibold text-[var(--primary-text)]">{userStats.rank}</div>
              <div className="text-xs text-[var(--secondary-text)]">{userStats.xp} / {userStats.xpToNext} XP</div>
            </div>
          </div>
          <div className="w-32 h-2 rounded-full bg-[var(--border)] overflow-hidden">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)]" initial={{ width: 0 }} animate={{ width: `${xpProgress}%` }} transition={{ duration: 1, ease: "easeOut" }} />
          </div>
          <div className="flex items-center gap-1 text-orange-400">
            <LucideFire className="w-4 h-4" />
            <span className="text-sm font-bold">{userStats.streak}</span>
          </div>
        </motion.div>
      </div>

      {/* Score Rings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { value: 87, label: "Confidence", sublabel: "+12%", color: "#3B82F6" },
          { value: 92, label: "Clarity", sublabel: "Excellent", color: "#8B5CF6" },
          { value: 78, label: "Charisma", sublabel: "Improving", color: "#F59E0B" },
          { value: 85, label: "Presence", sublabel: "Strong", color: "#10B981" },
          { value: 94, label: "STAR", sublabel: "Mastered", color: "#06B6D4" },
        ].map((score) => (
          <div key={score.label} className="glass rounded-2xl p-4 flex flex-col items-center">
            <ScoreRing value={score.value} size={64} strokeWidth={5} label={score.label} sublabel={score.sublabel} color={score.color} />
          </div>
        ))}
      </motion.div>

      {/* Quick Start - AI Interview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">Quick Start</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: LucideMic2, label: "HR Interview", href: "/mock-interview", gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10" },
            { icon: LucideBrain, label: "Technical", href: "/mock-interview", gradient: "from-purple-500 to-pink-500", bg: "bg-purple-500/10" },
            { icon: LucideUsers, label: "Manager Round", href: "/mock-interview", gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10" },
            { icon: LucideBuilding2, label: "Company Mode", href: "/company-modes", gradient: "from-amber-500 to-orange-500", bg: "bg-amber-500/10" },
          ].map((action, i) => (
            <Link key={action.label} to={action.href}>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }} whileHover={{ y: -4, scale: 1.02 }} className="glass rounded-2xl p-5 cursor-pointer group hover:border-[var(--primary)]/20 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${action.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm font-semibold text-[var(--primary-text)]">{action.label}</div>
                <div className="flex items-center gap-1 mt-2 text-xs text-[var(--secondary-text)] group-hover:text-[var(--primary)] transition-colors">
                  Start <LucideArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* AI Modes Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">AI Interview Modes</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {aiModes.map((mode, i) => (
            <Link key={mode.label} to={mode.href}>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.05 }} whileHover={{ y: -6, scale: 1.03 }} className="glass rounded-2xl p-5 cursor-pointer group relative overflow-hidden hover:border-[var(--primary)]/20 transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${mode.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <mode.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted-text)] bg-[var(--card)] px-2 py-0.5 rounded-full">{mode.tag}</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--primary-text)]">{mode.label}</div>
                  <div className="text-xs text-[var(--secondary-text)] mt-1">{mode.desc}</div>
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
          <h3 className="text-sm font-medium text-[var(--secondary-text)] uppercase tracking-wider mb-4">AI Intelligence</h3>
          <div className="flex flex-col gap-3">
            {intelligenceCards.map((card, i) => (
              <Link key={card.label} to={card.href}>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.05 }} whileHover={{ x: 4 }} className="glass rounded-xl p-4 flex items-center gap-4 cursor-pointer group hover:border-[var(--primary)]/20 transition-all">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[var(--primary-text)]">{card.label}</div>
                    <div className="text-xs text-[var(--secondary-text)]">{card.desc}</div>
                  </div>
                  <LucideArrowRight className="w-4 h-4 text-[var(--muted-text)] group-hover:text-[var(--primary)] transition-colors" />
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Daily Challenges */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <LucideZap className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-[var(--primary-text)]">Daily Challenges</h3>
              </div>
              <span className="text-xs text-[var(--secondary-text)]">Resets in 4h 23m</span>
            </div>
            <div className="flex flex-col gap-3">
              {dailyChallenges.map((challenge, i) => (
                <motion.div key={challenge.title} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <LucideZap className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[var(--primary-text)]">{challenge.title}</div>
                    <div className="text-xs text-[var(--secondary-text)]">{challenge.desc}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-amber-400">+{challenge.xp} XP</div>
                    <div className="text-[10px] text-[var(--muted-text)]">{challenge.difficulty}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <LucideTrophy className="w-5 h-5 text-[var(--primary)]" />
              <h3 className="text-lg font-bold text-[var(--primary-text)]">Achievements</h3>
              <span className="ml-auto text-xs text-[var(--secondary-text)]">{achievements.filter(a => a.earned).length}/{achievements.length}</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {achievements.map((badge, i) => (
                <motion.div key={badge.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 + i * 0.1 }} className={`flex flex-col items-center gap-2 p-3 rounded-xl ${badge.earned ? "bg-[var(--primary)]/10" : "bg-[var(--card)] opacity-40"}`}>
                  <badge.icon className={`w-6 h-6 ${badge.earned ? "text-[var(--primary)]" : "text-[var(--muted-text)]"}`} />
                  <span className="text-[10px] text-center text-[var(--secondary-text)]">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Live Activity & Stats */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Live Activity */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-[var(--success)]" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-[var(--success)] animate-ping" />
              </div>
              <h3 className="text-lg font-bold text-[var(--primary-text)]">Live Activity</h3>
            </div>
          </div>
          <WaveformMini />
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-[var(--secondary-text)]">AI Interviewer Active</span>
            <span className="text-[var(--success)] font-medium">Ready</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Interviews", value: userStats.totalInterviews },
              { label: "Avg Score", value: "87%" },
              { label: "Best Streak", value: "15" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-2 rounded-lg bg-[var(--card)]">
                <div className="text-sm font-bold text-[var(--primary-text)]">{stat.value}</div>
                <div className="text-[10px] text-[var(--secondary-text)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="lg:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--primary-text)]">Weekly Progress</h3>
              <p className="text-xs text-[var(--secondary-text)] mt-0.5">Interview sessions this week</p>
            </div>
            <div className="flex items-center gap-2">
              <LucideBarChart3 className="w-4 h-4 text-[var(--muted-text)]" />
              <span className="text-xs text-[var(--secondary-text)]">This Week</span>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-3">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const heights = [60, 80, 45, 90, 70, 95, 85];
              const isToday = i === new Date().getDay() - 1 || (new Date().getDay() === 0 && i === 6);
              return (
                <div key={day} className="flex flex-col items-center gap-2">
                  <motion.div initial={{ height: 0 }} animate={{ height: `${heights[i]}%` }} transition={{ delay: 0.9 + i * 0.05, duration: 0.8, ease: "easeOut" }} className={`w-full rounded-lg ${isToday ? "bg-gradient-to-t from-[var(--primary)] to-[var(--accent-cyan)]" : "bg-[var(--border)]"}`} style={{ minHeight: 20 }} />
                  <span className={`text-xs ${isToday ? "text-[var(--primary)] font-medium" : "text-[var(--secondary-text)]"}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
