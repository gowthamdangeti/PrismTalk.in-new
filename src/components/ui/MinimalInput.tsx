import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MinimalInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const MinimalInput = ({ label, error, className, ...props }: MinimalInputProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-[var(--primary-text)] px-1">
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          className={cn(
            "w-full px-4 py-3.5 rounded-[var(--radius-input)] bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(6,83,197,0.2)] transition-all outline-none text-[var(--primary-text)] placeholder:text-[var(--placeholder)]",
            error && "border-[var(--danger)] focus:ring-[rgba(239,68,68,0.2)]",
            className
          )}
          {...props}
        />
        <motion.div
          layoutId="input-focus"
          className="absolute inset-0 rounded-[var(--radius-input)] pointer-events-none border border-[var(--primary)] opacity-0 group-focus-within:opacity-100 transition-opacity"
        />
      </div>
      {error && (
        <span className="text-xs text-[var(--danger)] px-1 mt-0.5">{error}</span>
      )}
    </div>
  );
};
