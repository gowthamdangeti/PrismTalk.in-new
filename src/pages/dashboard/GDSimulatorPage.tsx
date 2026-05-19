import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { 
  LucideUsers, 
  LucideMic2, 
  LucideActivity, 
  LucideMessageSquare,
  LucidePhoneOff
} from "lucide-react";
import { cn } from "@/lib/utils";

const participants = [
  { id: 1, name: "AI Moderator", type: "mod", isSpeaking: false, status: "Listening" },
  { id: 2, name: "Aggressive Bot", type: "bot", isSpeaking: true, status: "Interjecting" },
  { id: 3, name: "Logical Bot", type: "bot", isSpeaking: false, status: "Thinking" },
  { id: 4, name: "Supportive Bot", type: "bot", isSpeaking: false, status: "Agreeing" },
  { id: 5, name: "You", type: "user", isSpeaking: false, status: "Waiting" },
];

export default function GDSimulatorPage() {
  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">GD Simulation: Ethical AI</h1>
          <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">
            <span className="flex items-center gap-1"><LucideUsers className="w-3 h-3" /> 5 Participants</span>
            <span className="flex items-center gap-1 text-primary"><LucideActivity className="w-3 h-3" /> Topic: AI Governance</span>
          </div>
        </div>
        <PremiumButton variant="outline" className="text-red-500 border-red-500 hover:bg-red-500/5">
          <LucidePhoneOff className="w-4 h-4" /> Leave Room
        </PremiumButton>
      </div>

      <div className="flex-1 grid lg:grid-cols-3 gap-8 min-h-0">
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {participants.map((p) => (
            <GlassCard 
              key={p.id} 
              className={cn(
                "relative overflow-hidden flex flex-col items-center justify-center gap-4 border-2 transition-all duration-300",
                p.isSpeaking ? "border-primary/50 shadow-lg shadow-primary/10" : "border-transparent"
              )}
              hover={false}
            >
              <div className="relative">
                {p.isSpeaking && (
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center relative z-10",
                  p.type === "mod" ? "bg-voice/20 text-voice" : p.type === "user" ? "bg-primary text-white" : "bg-zinc-100 dark:bg-zinc-800 text-[var(--text-secondary)]"
                )}>
                  {p.type === "user" ? <LucideMic2 className="w-8 h-8" /> : <LucideUsers className="w-8 h-8" />}
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-sm">{p.name}</div>
                <div className={cn("text-[10px] uppercase tracking-widest font-bold mt-1", p.isSpeaking ? "text-primary" : "text-[var(--text-secondary)]")}>
                  {p.status}
                </div>
              </div>
              {p.isSpeaking && (
                <div className="absolute bottom-4 flex gap-0.5">
                   {Array.from({ length: 12 }).map((_, i) => (
                     <motion.div
                       key={i}
                       animate={{ height: [4, Math.random() * 12 + 4, 4] }}
                       transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.03 }}
                       className="w-1 bg-primary/40 rounded-full"
                     />
                   ))}
                </div>
              )}
            </GlassCard>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex flex-col gap-6" hover={false}>
            <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
              <LucideActivity className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Dominance Analysis</h3>
            </div>
            
            <div className="flex flex-col gap-6">
               {participants.map((p) => (
                 <div key={p.id} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                      <span>{p.name}</span>
                      <span>{p.type === "mod" ? "12%" : p.type === "user" ? "28%" : "20%"}</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                       <motion.div
                         initial={{ width: 0 }}
                         animate={{ width: p.type === "user" ? "28%" : "20%" }}
                         className={cn("h-full", p.type === "user" ? "bg-primary" : "bg-zinc-400")}
                       />
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-4 p-4 rounded-2xl bg-[#0F1724] border border-white/[0.06]">
               <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-cyan)] mb-3">AI Suggestion</h4>
               <p className="text-sm italic leading-relaxed text-slate-200">
                 "You are currently second in dominance. Try to interject with a logical point during the next transition to gain the lead."
               </p>
            </div>
          </GlassCard>

          <GlassCard className="flex-1 flex flex-col gap-4" hover={false}>
             <div className="flex items-center gap-2 mb-2">
                <LucideMessageSquare className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Live GD Notes</h3>
             </div>
             <div className="flex flex-col gap-3">
                <div className="p-3 rounded-xl bg-[#0F1724] border border-white/[0.06] text-xs leading-relaxed">
                   <span className="font-bold text-[var(--accent-cyan)]">02:45</span> - <span className="text-slate-200">Aggressive Bot made a point about AI regulation.</span>
                </div>
                <div className="p-3 rounded-xl bg-[#0F1724] border border-white/[0.06] text-xs leading-relaxed">
                   <span className="font-bold text-[var(--accent-cyan)]">03:12</span> - <span className="text-slate-200">You successfully countered with ethical considerations.</span>
                </div>
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
