import { motion, AnimatePresence } from "framer-motion";
import { LucideCommand, LucideLoader2, LucideArrowRight, LucideEye, LucideEyeOff } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { ThemeToggle } from "@/components/ThemeToggle";

const WaveformBar = ({ delay, height, color }: { delay: number; height: number; color: string }) => (
  <motion.div
    className={`w-[2px] rounded-full ${color}`}
    animate={{ height: [3, height, 3] }}
    transition={{ duration: 1.2, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const Particle = ({ delay }: { delay: number }) => {
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const size = Math.random() * 3 + 1;
  const duration = Math.random() * 15 + 10;
  
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: "var(--primary)", opacity: 0.15 }}
      animate={{
        y: [0, -40, 0],
        x: [0, Math.random() * 30 - 15, 0],
        opacity: [0.1, 0.4, 0.1],
      }}
      transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
};

const FloatingOrb = ({ className, style, delay }: { className: string; style?: React.CSSProperties; delay: number }) => (
  <motion.div
    className={`absolute rounded-full blur-[80px] ${className}`}
    style={style}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.2, 0.4, 0.2],
    }}
    transition={{ duration: 8, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialSignup = searchParams.get("signup") === "true";
  
  const [isSignup, setIsSignup] = useState(initialSignup);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  const { signIn, signUp, signInWithGoogle, user, initialized } = useAuthStore();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialized && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [initialized, user, navigate]);

  useEffect(() => {
    const authError = searchParams.get("error");
    if (authError) {
      const messages: Record<string, string> = {
        "no-supabase": "Authentication service is not configured.",
        "auth-failed": "Authentication failed. Please try again.",
        "no-session": "No session found. Please sign in again.",
        "callback-failed": "Sign-in process failed. Please try again.",
      };
      setError(messages[authError] || "An unexpected error occurred.");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (isSignup) {
      const result = await signUp(email, password, fullName);
      if (result.error) {
        setError(result.error);
      } else {
        navigate("/dashboard");
      }
    } else {
      const result = await signIn(email, password);
      if (result.error) {
        setError(result.error);
      } else {
        navigate("/dashboard");
      }
    }

    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    const result = await signInWithGoogle();
    if (result.error) {
      setError(result.error);
      setLoading(false);
    }
    // If no error, browser redirects to Google OAuth page
    // loading state will be reset when user returns via callback
  };

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500" style={{ background: "var(--background)" }}>
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0">
        <FloatingOrb className="w-[600px] h-[600px] top-[-10%] left-[-10%] opacity-20 dark:opacity-10" style={{ background: "var(--primary)" }} delay={0} />
        <FloatingOrb className="w-[500px] h-[500px] bottom-[-10%] right-[-10%] opacity-15 dark:opacity-8" style={{ background: "var(--accent-cyan)" }} delay={2} />
        <FloatingOrb className="w-[400px] h-[400px] top-[40%] right-[20%] opacity-10 dark:opacity-5" style={{ background: "#8B5CF6" }} delay={4} />
        <FloatingOrb className="w-[300px] h-[300px] bottom-[20%] left-[30%] opacity-10 dark:opacity-5" style={{ background: "var(--primary)" }} delay={6} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(var(--primary-text) 1px, transparent 1px), linear-gradient(90deg, var(--primary-text) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }, (_, i) => (
          <Particle key={i} delay={i * 0.5} />
        ))}
      </div>

      {/* Theme toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <LucideCommand className="w-6 h-6 text-white" />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 blur-xl opacity-40 dark:opacity-50" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[var(--primary-text)]">
              Prism<span className="text-[var(--primary)]">Talk</span>
            </span>
          </Link>
        </motion.div>

        {/* Auth Panel */}
        <div className="relative">
          {/* Glow effect behind panel */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-purple-500/20 rounded-[32px] blur-xl opacity-30 dark:opacity-50" />
          
          <div className="relative glass rounded-[28px] p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-[var(--primary-text)] mb-2"
              >
                {isSignup ? "Create Account" : "Welcome Back"}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm text-[var(--secondary-text)]"
              >
                {isSignup 
                  ? "Begin your AI-powered interview journey" 
                  : "Enter the AI interview operating system"}
              </motion.p>
            </div>

            {/* Waveform animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-[3px] h-10 mb-8"
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <WaveformBar
                  key={i}
                  delay={i * 0.06}
                  height={Math.random() * 24 + 8}
                  color={i % 3 === 0 ? "bg-blue-400/40" : i % 3 === 1 ? "bg-cyan-400/30" : "bg-purple-400/30"}
                />
              ))}
            </motion.div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Google Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full h-14 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center gap-3 text-[var(--primary-text)] font-medium transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--primary)]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <LucideLoader2 className="w-5 h-5 animate-spin text-[var(--primary)]" />
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </>
                )}
              </motion.button>

              {/* Divider */}
              <div className="relative flex items-center gap-4">
                <div className="flex-1 h-px bg-[var(--border)]" />
                <span className="text-xs text-[var(--muted-text)] uppercase tracking-wider">or</span>
                <div className="flex-1 h-px bg-[var(--border)]" />
              </div>

              {/* Name field (signup only) */}
              <AnimatePresence>
                {isSignup && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full h-14 px-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-[var(--primary-text)] placeholder:text-[var(--placeholder)] text-sm focus:outline-none focus:border-[var(--primary)]/50 focus:bg-[var(--hover)] transition-all duration-300"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        animate={{
                          boxShadow: focusedField === "name" 
                            ? "0 0 20px rgba(59, 130, 246, 0.15)" 
                            : "0 0 0px rgba(59, 130, 246, 0)",
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-14 px-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-[var(--primary-text)] placeholder:text-[var(--placeholder)] text-sm focus:outline-none focus:border-[var(--primary)]/50 focus:bg-[var(--hover)] transition-all duration-300"
                />
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    boxShadow: focusedField === "email" 
                      ? "0 0 20px rgba(59, 130, 246, 0.15)" 
                      : "0 0 0px rgba(59, 130, 246, 0)",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-14 px-5 pr-14 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-[var(--primary-text)] placeholder:text-[var(--placeholder)] text-sm focus:outline-none focus:border-[var(--primary)]/50 focus:bg-[var(--hover)] transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-text)] hover:text-[var(--secondary-text)] transition-colors"
                >
                  {showPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                </button>
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    boxShadow: focusedField === "password" 
                      ? "0 0 20px rgba(59, 130, 246, 0.15)" 
                      : "0 0 0px rgba(59, 130, 246, 0)",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center gap-2 text-white font-semibold overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 hover:opacity-100 transition-opacity" />
                {loading ? (
                  <LucideLoader2 className="w-5 h-5 animate-spin relative z-10" />
                ) : (
                  <>
                    <span className="relative z-10">{isSignup ? "Create Account" : "Enter System"}</span>
                    <LucideArrowRight className="w-4 h-4 relative z-10" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Toggle */}
            <div className="mt-8 text-center">
              <p className="text-sm text-[var(--secondary-text)]">
                {isSignup ? "Already have an account?" : "New to PrismTalk?"}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsSignup(!isSignup);
                    setError("");
                  }}
                  className="text-[var(--primary)] hover:opacity-80 font-medium transition-colors"
                >
                  {isSignup ? "Sign In" : "Create Account"}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom AI indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-2 mt-8"
        >
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-[var(--primary)] animate-ping" />
          </div>
          <span className="text-xs text-[var(--muted-text)]">AI Systems Online</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
