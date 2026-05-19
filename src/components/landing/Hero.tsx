import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideArrowRight, LucideMic, LucideBot, LucideSparkles, LucideActivity, LucideBrain, LucideTarget } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef, useEffect, useState } from "react";

const WaveformBar = ({ delay, height }: { delay: number; height: number }) => (
  <motion.div
    className="w-[3px] rounded-full bg-gradient-to-t from-[var(--primary)] to-[var(--accent-cyan)]"
    animate={{ height: [4, height, 4] }}
    transition={{ duration: 1.2, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const FloatingWidget = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    className={className}
    animate={{ y: [0, -12, 0], x: [0, 4, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const ConfidenceMeter = () => {
  const [value, setValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setValue(87);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="w-16 h-16 relative">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="var(--border)"
            strokeWidth="3"
          />
          <motion.path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="url(#confidenceGradient)"
            strokeWidth="3"
            strokeDasharray={`${value}, 100`}
            strokeLinecap="round"
            initial={{ strokeDasharray: "0, 100" }}
            animate={{ strokeDasharray: `${value}, 100` }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          />
          <defs>
            <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-[var(--primary-text)]">{value}%</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-[var(--secondary-text)]">Confidence</span>
        <span className="text-xs text-[var(--success)] font-semibold">+12% this week</span>
      </div>
    </div>
  );
};

const SpeakingPulse = () => (
  <div className="flex items-center gap-2">
    <div className="relative">
      <div className="w-3 h-3 rounded-full bg-[var(--success)]" />
      <div className="absolute inset-0 w-3 h-3 rounded-full bg-[var(--success)] pulse-ring" />
    </div>
    <span className="text-xs font-medium text-[var(--success)]">AI Speaking</span>
  </div>
);

const ParticleField = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: "var(--primary)",
            opacity: 0.15,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX - window.innerWidth / 2) / 50);
      mouseY.set((e.clientY - window.innerHeight / 2) / 50);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-20">
      <ParticleField />

      {/* Ambient orbs - theme aware */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 dark:opacity-10" style={{ background: "var(--primary)" }} />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 dark:opacity-8" style={{ background: "var(--accent-cyan)" }} />
      <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full blur-[80px] opacity-10 dark:opacity-5" style={{ background: "#8B5CF6" }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(var(--primary-text) 1px, transparent 1px), linear-gradient(90deg, var(--primary-text) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      <motion.div style={{ y, opacity, scale }} className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content - 7 columns */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass w-fit"
            >
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-[var(--primary)] pulse-ring" />
              </div>
              <span className="text-sm font-medium text-[var(--secondary-text)]">
                <span className="text-[var(--primary)] font-semibold">Live</span> AI Voice Intelligence
              </span>
            </motion.div>

            {/* Heading */}
            <div className="flex flex-col gap-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95] text-[var(--heading)]"
              >
                Practice Real
                <br />
                <span className="gradient-text-hero">Interviews</span>
                <br />
                <span className="text-[var(--primary-text)]">with AI</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="text-lg sm:text-xl text-[var(--secondary-text)] leading-relaxed max-w-xl font-light"
              >
                Realistic AI voice interviews designed to improve confidence, communication, and placement readiness.
              </motion.p>
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/login">
                <PremiumButton variant="primary" className="px-8 py-4 text-base group">
                  Start Interview
                  <LucideArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </PremiumButton>
              </Link>
              <PremiumButton variant="secondary" className="px-8 py-4 text-base">
                Explore Features
              </PremiumButton>
            </motion.div>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
              className="flex flex-wrap gap-3"
            >
              {[
                { icon: LucideMic, label: "Voice AI" },
                { icon: LucideBrain, label: "Smart Feedback" },
                { icon: LucideTarget, label: "Placement Ready" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full glass text-sm font-medium text-[var(--secondary-text)]"
                >
                  <item.icon className="w-4 h-4 text-[var(--primary)]" />
                  {item.label}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Immersive AI Interface - 5 columns */}
          <div className="lg:col-span-5 relative">
            <motion.div
              style={{ x: springX, y: springY }}
              className="relative"
            >
              {/* Main AI Interview Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="glass rounded-3xl p-6 relative overflow-hidden"
              >
                {/* AI Status Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
                        <LucideBot className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[var(--success)] border-2 border-[var(--card)]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--primary-text)]">AI Interviewer</div>
                      <SpeakingPulse />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--primary)]/10">
                    <LucideActivity className="w-3.5 h-3.5 text-[var(--primary)]" />
                    <span className="text-xs font-semibold text-[var(--primary)]">Live</span>
                  </div>
                </div>

                {/* Waveform */}
                <div className="flex items-center justify-center gap-[3px] h-16 mb-6 px-4">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <WaveformBar
                      key={i}
                      delay={i * 0.05}
                      height={Math.random() * 32 + 8}
                    />
                  ))}
                </div>

                {/* AI Message */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="p-4 rounded-2xl bg-[var(--primary)]/5 border border-[var(--primary)]/10 mb-4"
                >
                  <p className="text-sm text-[var(--primary-text)] leading-relaxed">
                    "Tell me about a challenging project you've worked on and how you handled it."
                  </p>
                </motion.div>

                {/* User Response Area */}
                <div className="flex items-center gap-3 p-4 rounded-2xl border border-dashed border-[var(--border)]">
                  <div className="w-8 h-8 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center">
                    <LucideMic className="w-4 h-4 text-[var(--secondary-text)]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-3/4 rounded-full bg-[var(--border)] overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] rounded-full"
                        animate={{ width: ["0%", "60%", "40%", "80%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-[var(--muted-text)]">Listening...</span>
                </div>
              </motion.div>

              {/* Floating Widgets */}
              <FloatingWidget delay={0} className="absolute -top-6 -right-6">
                <div className="glass rounded-2xl p-4 glow-blue">
                  <ConfidenceMeter />
                </div>
              </FloatingWidget>

              <FloatingWidget delay={2} className="absolute -bottom-4 -left-8">
                <div className="glass rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--success)]/10 flex items-center justify-center">
                    <LucideSparkles className="w-5 h-5 text-[var(--success)]" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--secondary-text)]">STAR Method</div>
                    <div className="text-sm font-semibold text-[var(--success)]">Detected ✓</div>
                  </div>
                </div>
              </FloatingWidget>

              {/* Response Score Card */}
              <FloatingWidget delay={4} className="absolute top-1/2 -right-12 hidden xl:block">
                <div className="glass rounded-2xl p-4 w-40">
                  <div className="text-xs text-[var(--secondary-text)] mb-2">Response Quality</div>
                  <div className="flex items-end gap-1 h-12">
                    {[40, 65, 45, 80, 55, 90, 70, 85].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-[var(--primary)]/30 to-[var(--accent-cyan)]/30"
                        animate={{ height: [`${h * 0.5}%`, `${h}%`, `${h * 0.5}%`] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              </FloatingWidget>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom gradient fade - theme aware */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none" />
    </section>
  );
};
