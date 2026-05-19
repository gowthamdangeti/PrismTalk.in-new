import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className, hover = true }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.005 } : {}}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "glass rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-atmospheric)] transition-all duration-300",
        hover && "glass-hover hover:shadow-[var(--shadow-atmospheric)] hover:border-[rgba(6,83,197,0.15)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
