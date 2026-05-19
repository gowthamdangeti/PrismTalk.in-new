import { motion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideCommand } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500"
      style={{
        background: scrolled 
          ? "rgba(250, 251, 255, 0.8)" 
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center group-hover:scale-105 transition-transform">
              <LucideCommand className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-lg font-bold tracking-tight text-[var(--primary-text)]">
            Prism<span className="text-[var(--primary)]">Talk</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {["Features", "Modes", "Analytics", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-2 text-sm font-medium text-[var(--secondary-text)] hover:text-[var(--primary-text)] rounded-xl hover:bg-[var(--hover)] transition-all duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/login" className="hidden sm:block text-sm font-medium text-[var(--secondary-text)] hover:text-[var(--primary-text)] transition-colors px-4 py-2">
            Login
          </Link>
          <Link to="/login">
            <PremiumButton variant="primary" className="px-5 py-2.5 text-sm">
              Get Started
            </PremiumButton>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};
