import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface PremiumButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "voice";
  icon?: React.ElementType;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  children: React.ReactNode;
}

export const PremiumButton = ({
  children,
  className,
  variant = "primary",
  icon: Icon,
  loading,
  disabled,
  onClick,
  type = "button",
}: PremiumButtonProps) => {
  const variants = {
    primary: "bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] text-white hover:opacity-95 shadow-[var(--shadow-button)] transition-all duration-300",
    secondary: "bg-[var(--card)] text-[var(--primary-text)] border border-[var(--border)] hover:bg-[var(--hover)]",
    outline: "bg-transparent border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)]/5",
    ghost: "bg-transparent text-[var(--primary-text)] hover:bg-[var(--hover)]",
    voice: "bg-[var(--accent-cyan)] text-white hover:opacity-90 shadow-lg shadow-[var(--accent-cyan)]/20",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      type={type}
      disabled={disabled || loading}
      className={cn(
        "relative flex items-center justify-center gap-2 px-6 py-3 rounded-[var(--radius-button)] font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
    >
      {loading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
        />
      ) : (
        <>
          {Icon && <Icon className="w-5 h-5" />}
          {children}
        </>
      )}
    </motion.button>
  );
};
