import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucideMic2, 
  LucideVideo, 
  LucideVideoOff, 
  LucideMicOff, 
  LucidePhoneOff, 
  LucideClock, 
  LucideMessageSquare,
  LucideCommand
} from "lucide-react";
import { useState } from "react";

export default function MockInterviewPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [transcript] = useState([
    { role: "interviewer", text: "Welcome, Durga. Let's start with a classic: Tell me about a time you had to handle a major conflict within your team." },
  ]);

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Technical Interview: Senior Frontend Engineer</h1>
          <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">
            <span className="flex items-center gap-1"><LucideClock className="w-3 h-3" /> 12:45 / 30:00</span>
            <span className="flex items-center gap-1 text-green-500"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live Session</span>
          </div>
        </div>
        <PremiumButton variant="outline" className="text-red-500 border-red-500 hover:bg-red-500/5">
          <LucidePhoneOff className="w-4 h-4" /> End Interview
        </PremiumButton>
      </div>

      <div className="flex-1 grid lg:grid-cols-2 gap-8 min-h-0">
        <div className="flex flex-col gap-6">
          <div className="flex-1 grid grid-rows-2 gap-6">
            <GlassCard className="relative overflow-hidden flex items-center justify-center p-0 border-primary/20" hover={false}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-zinc-900 to-zinc-950 -z-10" />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(110,86,207,0.2),transparent_70%)]"
              />
              <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 rounded-full glass border-primary/30 flex items-center justify-center relative">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
                  />
                  <LucideCommand className="w-12 h-12 text-primary relative z-10" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl">AI Interviewer</div>
                  <div className="text-xs text-[var(--text-secondary)] uppercase tracking-widest font-semibold mt-1">Speaking...</div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 h-12 flex items-end gap-1 px-4">
                {Array.from({ length: 40 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, Math.random() * 32 + 4, 4] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                    className="flex-1 bg-primary/40 rounded-full"
                  />
                ))}
              </div>
            </GlassCard>

            <GlassCard className="relative overflow-hidden p-0 bg-zinc-900 flex items-center justify-center" hover={false}>
              {isVideoOff ? (
                <div className="flex flex-col items-center gap-4 text-[var(--text-secondary)]">
                  <LucideVideoOff className="w-12 h-12" />
                  <span className="text-sm font-medium">Camera is turned off</span>
                </div>
              ) : (
                <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
                   <span className="text-zinc-500 font-medium">Video Feed Active</span>
                </div>
              )}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl glass text-xs font-bold flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-green-500" /> User (You)
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                 <button onClick={() => setIsMuted(!isMuted)} className={`p-3 rounded-xl glass hover:bg-white/10 transition-colors ${isMuted ? "text-red-500" : "text-white"}`}>
                   {isMuted ? <LucideMicOff className="w-5 h-5" /> : <LucideMic2 className="w-5 h-5" />}
                 </button>
                 <button onClick={() => setIsVideoOff(!isVideoOff)} className={`p-3 rounded-xl glass hover:bg-white/10 transition-colors ${isVideoOff ? "text-red-500" : "text-white"}`}>
                   {isVideoOff ? <LucideVideoOff className="w-5 h-5" /> : <LucideVideo className="w-5 h-5" />}
                 </button>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex-1 flex flex-col gap-6 h-full overflow-hidden" hover={false}>
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-2">
                <LucideMessageSquare className="w-5 h-5 text-[var(--primary)]" />
                <h3 className="font-bold text-[var(--card-title)]">Live Transcript</h3>
              </div>
              <PremiumButton variant="ghost" className="text-xs h-8 border border-[var(--border)] text-[var(--primary-text)] hover:bg-[var(--hover)] hover:border-[var(--primary)]/30">
                Export PDF
              </PremiumButton>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-4 flex flex-col gap-4 custom-scrollbar">
              {transcript.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col gap-2 ${msg.role === "interviewer" ? "items-start" : "items-end"}`}
                >
                  <div className={`px-5 py-4 rounded-[24px] max-w-[85%] text-sm leading-relaxed font-medium shadow-sm ${
                    msg.role === "interviewer" 
                      ? "bg-slate-900 text-slate-50 border border-white/[0.06] rounded-tl-none" 
                      : "bg-[var(--primary)] text-white rounded-tr-none shadow-[var(--shadow-button)]"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-[var(--muted-text)] font-semibold uppercase tracking-wider px-1">
                    {msg.role === "interviewer" ? "AI Interviewer" : "You"} • 12:44
                  </span>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 text-[var(--primary)] mt-auto px-1">
                 <motion.div
                   animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                   transition={{ duration: 1, repeat: Infinity }}
                   className="w-2 h-2 rounded-full bg-[var(--primary)] shadow-[var(--shadow-glow)]"
                 />
                 <span className="text-xs font-semibold italic">User is speaking...</span>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-[var(--border)]">
               <div className="flex flex-col gap-3">
                 <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--secondary-text)]">
                   <span>AI Sentiment Analysis</span>
                   <span className="text-[var(--accent-cyan)]">Very Confident</span>
                 </div>
                 <div className="w-full h-2 bg-[var(--hover)] rounded-full overflow-hidden">
                   <motion.div
                     initial={{ width: 0 }}
                     animate={{ width: "85%" }}
                     className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] rounded-full"
                   />
                 </div>
               </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
