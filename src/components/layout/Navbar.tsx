import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideCommand } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-[var(--surface)] dark:bg-[var(--surface)] backdrop-blur-xl border-b border-[var(--border)] transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <LucideCommand className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold tracking-tight">PrismTalk AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/#features" className="text-sm font-medium text-[var(--text-secondary)] hover:text-foreground transition-colors">
            Features
          </Link>
          <Link to="/about" className="text-sm font-medium text-[var(--text-secondary)] hover:text-foreground transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link to="/login" className="text-sm font-medium text-[var(--secondary-text)] hover:text-[var(--primary-text)] transition-colors">
            Login
          </Link>
          <PremiumButton variant="primary" className="px-6 py-2 text-sm">
            Get Started
          </PremiumButton>
        </div>
      </div>
    </motion.nav>
  );
};
