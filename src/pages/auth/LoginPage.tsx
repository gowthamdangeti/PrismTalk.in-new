import { motion } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { MinimalInput } from "@/components/ui/MinimalInput";
import { GlassCard } from "@/components/ui/GlassCard";
import { LucideCommand, LucideMic, LucideLoader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { signIn, signUp, signInWithGoogle } = useAuthStore();
  const navigate = useNavigate();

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
  };

  return (
    <div className="flex min-h-screen overflow-hidden">
      {/* Left Side: Auth Form */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex-[0.8] lg:flex-[0.5] flex flex-col justify-center px-8 md:px-20 lg:px-32 bg-[var(--surface)] z-10 transition-colors duration-500 relative overflow-hidden"
      >
        <div className="flex items-center justify-between w-full mb-12">
          <Link to="/" className="flex items-center gap-2">
            <LucideCommand className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">PrismTalk AI</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            {isSignup ? "Create an account" : "Welcome back"}
          </h1>
          <p className="text-[var(--secondary-text)]">
            {isSignup
              ? "Join the next generation of top talent."
              : "Continue your journey to interview mastery."}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(110,86,207,0.2)" }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-[58px] rounded-[18px] bg-white/4 border border-white/8 flex items-center justify-center gap-3 text-white font-medium transition-all duration-300 hover:bg-white/8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <LucideLoader2 className="w-5 h-5 animate-spin" />
            ) : (
              <svg viewBox="0 0 24 24" className="w-6 h-6">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            <span>Continue with Google</span>
          </motion.button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-subtle" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[var(--surface)] px-2 text-[var(--secondary-text)]">
                Or continue with email
              </span>
            </div>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {isSignup && (
              <MinimalInput 
                label="Full Name" 
                placeholder="John Doe" 
                value={fullName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullName(e.target.value)}
              />
            )}
            <MinimalInput 
              label="Email Address" 
              type="email" 
              placeholder="john@example.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
            <MinimalInput 
              label="Password" 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            />
            
            {!isSignup && (
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)] cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-primary focus:ring-primary" />
                  Remember me
                </label>
                <button type="button" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </button>
              </div>
            )}

            <PremiumButton 
              variant="primary" 
              className="w-full py-4 text-lg mt-2"
              type="submit"
              disabled={loading}
            >
              {loading ? <LucideLoader2 className="w-5 h-5 animate-spin" /> : (isSignup ? "Create Account" : "Sign In")}
            </PremiumButton>
          </form>

          <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="font-semibold text-primary hover:underline"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </motion.div>

      {/* Right Side: Cinematic AI Visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center bg-[var(--background)] overflow-hidden transition-colors duration-500">
        {/* Blue AI Glow Background */}
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_50%,rgba(6,83,197,0.2),transparent_70%)]" />
          <div className="absolute top-[30%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.15),transparent_70%)]" />
        </div>
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_50%,rgba(6,83,197,0.25),transparent_70%)]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 w-full max-w-xl flex flex-col items-center gap-12"
        >
          <div className="relative w-80 h-80">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 40px rgba(6,83,197,0.2)",
                  "0 0 80px rgba(6,83,197,0.4)",
                  "0 0 40px rgba(6,83,197,0.2)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-[var(--primary)]/25 via-[var(--accent-cyan)]/15 to-transparent blur-xl"
            />
            <GlassCard className="w-full h-full flex items-center justify-center border-[rgba(6,83,197,0.2)] !bg-[rgba(6,83,197,0.08)] backdrop-blur-3xl rounded-[40px]">
              <div className="flex flex-col items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[var(--primary)]/25 flex items-center justify-center animate-pulse shadow-[var(--shadow-glow)]">
                  <LucideMic className="w-12 h-12 text-[var(--accent-cyan)]" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-32 h-2 rounded-full bg-[var(--primary)]/20 overflow-hidden">
                    <motion.div
                      animate={{ x: [-128, 128] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-full h-full bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent"
                    />
                  </div>
                  <div className="w-24 h-2 rounded-full bg-[var(--accent-cyan)]/20 overflow-hidden">
                    <motion.div
                      animate={{ x: [96, -96] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="w-full h-full bg-gradient-to-r from-transparent via-[var(--accent-cyan)] to-transparent"
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="text-center flex flex-col gap-4">
            <h2 className="text-4xl font-bold tracking-tight text-[var(--primary-text)] text-balance">
              The AI Operating System <br />
              <span className="text-primary">for Human Potential.</span>
            </h2>
            <p className="text-[var(--secondary-text)] max-w-sm mx-auto">
              Master the art of communication with real-time feedback and data-driven insights.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
