import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LucideLayoutDashboard, 
  LucideMic2, 
  LucideUsers, 
  LucidePlayCircle, 
  LucideZap, 
  LucideLineChart, 
  LucideSettings,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCommand,
  LucideTrophy
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";

const sidebarItems = [
  { icon: LucideLayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: LucideMic2, label: "Mock Interview", href: "/mock-interview" },
  { icon: LucideUsers, label: "GD Simulator", href: "/gd-simulator" },
  { icon: LucidePlayCircle, label: "Replay Coach", href: "/replay-coach" },
  { icon: LucideZap, label: "Daily Challenge", href: "/daily-challenge" },
  { icon: LucideTrophy, label: "Placement Score", href: "/placement-score" },
  { icon: LucideLineChart, label: "Analytics", href: "/analytics" },
  { icon: LucideSettings, label: "Settings", href: "/settings" },
];

export const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const location = useLocation();

  return (
    <motion.div
      animate={{ width: isExpanded ? 240 : 88 }}
      className="fixed left-6 top-6 bottom-6 z-50 glass rounded-[24px] p-3 flex flex-col gap-4 shadow-[var(--shadow-atmospheric)] hidden lg:flex transition-all duration-500"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] flex items-center justify-center shrink-0 shadow-[var(--shadow-button)]">
          <LucideCommand className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-bold text-lg tracking-tight whitespace-nowrap text-[var(--primary-text)]"
            >
              PrismTalk
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <div className="flex-1 flex flex-col gap-1">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link key={item.label} to={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-[var(--primary)] text-white shadow-[var(--shadow-button)]" 
                    : "text-[var(--secondary-text)] hover:bg-[var(--hover)] hover:text-[var(--primary-text)]"
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!isExpanded && (
                   <div className="absolute left-16 px-2 py-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-atmospheric)] text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 text-[var(--primary-text)]">
                    {item.label}
                   </div>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-center p-2 rounded-xl bg-[var(--hover)] hover:bg-[var(--hover)] hover:opacity-80 transition-all duration-300 text-[var(--primary-text)]"
      >
        {isExpanded ? (
          <LucideChevronLeft className="w-4 h-4" />
        ) : (
          <LucideChevronRight className="w-4 h-4" />
        )}
      </button>
    </motion.div>
  );
};
