import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucideFlame, 
  LucideStar, 
  LucideTrophy, 
  LucideZap,
  LucideTarget,
  LucideClock,
  LucideAward,
  LucideCheckCircle
} from "lucide-react";

const challenges = [
  { 
    id: 1, 
    title: "Speed Speaking", 
    description: "Explain a complex topic in 60 seconds", 
    xp: 50, 
    difficulty: "Easy",
    icon: LucideZap,
    color: "text-yellow-500",
    completed: true
  },
  { 
    id: 2, 
    title: "STAR Method", 
    description: "Answer using Situation-Task-Action-Result", 
    xp: 75, 
    difficulty: "Medium",
    icon: LucideStar,
    color: "text-primary",
    completed: false
  },
  { 
    id: 3, 
    title: "Pressure Pitch", 
    description: "Handle rapid-fire questions under time pressure", 
    xp: 100, 
    difficulty: "Hard",
    icon: LucideTarget,
    color: "text-red-500",
    completed: false
  },
  { 
    id: 4, 
    title: "Vocabulary Builder", 
    description: "Use 5 new professional words correctly", 
    xp: 60, 
    difficulty: "Medium",
    icon: LucideAward,
    color: "text-voice",
    completed: false
  },
];

const leaderboard = [
  { rank: 1, name: "Sarah Chen", xp: 2450, avatar: "SC" },
  { rank: 2, name: "Rahul Sharma", xp: 2380, avatar: "RS" },
  { rank: 3, name: "You", xp: 2150, avatar: "DP", isUser: true },
  { rank: 4, name: "Emily Rodriguez", xp: 1980, avatar: "ER" },
  { rank: 5, name: "David Kim", xp: 1850, avatar: "DK" },
];

export default function DailyChallengePage() {
  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Daily Challenges</h1>
          <p className="text-[var(--text-secondary)]">Complete challenges to earn XP and climb the leaderboard</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0F1724] border border-white/[0.06]">
            <LucideFlame className="w-5 h-5 text-orange-400" />
            <span className="font-bold text-white">12 Day Streak</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)]">
            <LucideTrophy className="w-5 h-5" />
            <span className="font-bold">2,150 XP</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Today's Challenges</h2>
            <PremiumButton variant="secondary" className="text-sm">View All Challenges</PremiumButton>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {challenges.map((challenge, i) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className={`h-full flex flex-col gap-4 relative overflow-hidden ${
                  challenge.completed ? "opacity-60" : ""
                }`}>
                  {challenge.completed && (
                    <div className="absolute top-4 right-4">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                        <LucideCheckCircle className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-2xl bg-[#0F1724] border border-white/[0.06] flex items-center justify-center ${challenge.color}`}>
                    <challenge.icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold">{challenge.title}</h3>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        challenge.difficulty === "Easy" ? "bg-green-500/10 text-green-500" :
                        challenge.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-500" :
                        "bg-red-500/10 text-red-500"
                      }`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{challenge.description}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm font-bold text-primary">
                      <LucideStar className="w-4 h-4" />
                      <span>{challenge.xp} XP</span>
                    </div>
                    <PremiumButton 
                      variant={challenge.completed ? "secondary" : "primary"}
                      disabled={challenge.completed}
                      className="text-sm"
                    >
                      {challenge.completed ? "Completed" : "Start Challenge"}
                    </PremiumButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex flex-col gap-6" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideTrophy className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Leaderboard</h3>
            </div>

            <div className="flex flex-col gap-3">
              {leaderboard.map((user) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: user.rank * 0.1 }}
                  className={`flex items-center gap-3 p-3 rounded-2xl transition-colors ${
                    user.isUser ? "bg-[var(--primary)]/10 border border-[var(--primary)]/30" : "hover:bg-[var(--hover)]"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${
                    user.rank === 1 ? "bg-yellow-500 text-white" :
                    user.rank === 2 ? "bg-zinc-400 text-white" :
                    user.rank === 3 ? "bg-orange-600 text-white" :
                    "bg-[#0F1724] border border-white/[0.06] text-white"
                  }`}>
                    {user.rank}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center text-white font-bold text-sm">
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm">{user.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{user.xp} XP</div>
                  </div>
                  {user.isUser && (
                    <div className="text-xs font-bold text-primary">You</div>
                  )}
                </motion.div>
              ))}
            </div>

            <PremiumButton variant="secondary" className="w-full text-sm">
              View Full Leaderboard
            </PremiumButton>
          </GlassCard>

          <GlassCard className="p-6 bg-gradient-to-br from-primary/10 to-voice/10 border border-primary/20" hover={false}>
            <div className="flex items-center gap-3 mb-4">
              <LucideClock className="w-6 h-6 text-primary" />
              <h3 className="font-bold">Weekly Goal</h3>
            </div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold">450</span>
              <span className="text-[var(--text-secondary)] mb-1">/ 500 XP</span>
            </div>
            <div className="w-full h-2 bg-[var(--hover)] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "90%" }}
                className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)]"
              />
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-3">
              50 more XP to complete your weekly goal!
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
