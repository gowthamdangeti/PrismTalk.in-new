import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LucideLayoutDashboard, 
  LucideMic2, 
  LucideUsers, 
  LucideZap, 
  LucideTrophy,
  LucideSettings,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCommand,
  LucideBarChart3,
  LucideLogOut,
  LucideShieldAlert,
  LucideFlame,
  LucideSwords,
  LucideBrain,
  LucideActivity,
  LucideTarget,
  LucideAlertTriangle,
  LucideClock,
  LucideBuilding2,
  LucideMessageSquare,
  LucideSparkles,
  LucideChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

const navSections = [
  {
    label: "Main",
    items: [
      { icon: LucideLayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: LucideMic2, label: "AI Interview", href: "/mock-interview" },
      { icon: LucideUsers, label: "GD Simulator", href: "/gd-simulator" },
      { icon: LucideBarChart3, label: "Analytics", href: "/analytics" },
    ]
  },
  {
    label: "AI Modes",
    items: [
      { icon: LucideShieldAlert, label: "Pressure Mode", href: "/pressure-mode" },
      { icon: LucideFlame, label: "Toxic Interviewer", href: "/toxic-interviewer" },
      { icon: LucideActivity, label: "Chaos Mode", href: "/chaos-mode" },
      { icon: LucideSwords, label: "Battle Mode", href: "/battle-mode" },
      { icon: LucideBrain, label: "Debate Duel", href: "/debate-duel" },
    ]
  },
  {
    label: "Intelligence",
    items: [
      { icon: LucideTarget, label: "Memory Engine", href: "/memory-engine" },
      { icon: LucideAlertTriangle, label: "Confidence Tracker", href: "/confidence-tracker" },
      { icon: LucideClock, label: "Silence Detector", href: "/silence-detector" },
      { icon: LucideSparkles, label: "Personality AI", href: "/personality-switcher" },
      { icon: LucideBuilding2, label: "Company Modes", href: "/company-modes" },
    ]
  },
  {
    label: "Challenges",
    items: [
      { icon: LucideZap, label: "Daily Challenge", href: "/daily-challenge" },
      { icon: LucideTrophy, label: "Daily Boss", href: "/daily-boss" },
      { icon: LucideMessageSquare, label: "Trap Questions", href: "/trap-questions" },
      { icon: LucideTrophy, label: "Placement Score", href: "/placement-score" },
    ]
  }
];

export const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "Main": true,
    "AI Modes": true,
    "Intelligence": false,
    "Challenges": false,
  });
  const location = useLocation();
  const { signOut } = useAuthStore();

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <motion.aside
      animate={{ width: isExpanded ? 280 : 80 }}
      className="fixed left-0 top-0 bottom-0 z-50 hidden lg:flex flex-col transition-colors duration-500"
      style={{ background: "var(--sidebar)", borderRight: "1px solid var(--border)" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
            <LucideCommand className="w-5 h-5 text-white" />
          </div>
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] blur-lg opacity-30" />
        </div>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden"
            >
              <span className="text-lg font-bold text-[var(--primary-text)] whitespace-nowrap">
                Prism<span className="text-[var(--primary)]">Talk</span>
              </span>
              <div className="text-[10px] text-[var(--muted-text)] uppercase tracking-wider">AI OS v2.0</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Sections */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label} className="mb-2">
            {/* Section Header */}
            <button
              onClick={() => isExpanded && toggleSection(section.label)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg w-full text-left transition-colors",
                isExpanded ? "cursor-pointer" : "cursor-default"
              )}
            >
              {isExpanded && (
                <>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-text)] flex-1">
                    {section.label}
                  </span>
                  <motion.div
                    animate={{ rotate: expandedSections[section.label] ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <LucideChevronDown className="w-3 h-3 text-[var(--muted-text)]" />
                  </motion.div>
                </>
              )}
            </button>

            {/* Section Items */}
            <AnimatePresence>
              {(expandedSections[section.label] || !isExpanded) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden flex flex-col gap-0.5"
                >
                  {section.items.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link key={item.label} to={item.href}>
                        <motion.div
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group relative cursor-pointer",
                            isActive 
                              ? "bg-[var(--primary)]/15 text-[var(--primary)]" 
                              : "text-[var(--secondary-text)] hover:text-[var(--primary-text)] hover:bg-[var(--hover)]"
                          )}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="absolute left-0 w-1 h-5 rounded-r-full bg-[var(--primary)]"
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}
                          <item.icon className="w-4 h-4 shrink-0" />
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
                            <div className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shadow-xl text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 text-[var(--primary-text)]">
                              {item.label}
                            </div>
                          )}
                        </motion.div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 flex flex-col gap-2" style={{ borderTop: "1px solid var(--border)" }}>
        <Link to="/settings">
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[var(--secondary-text)] hover:text-[var(--primary-text)] hover:bg-[var(--hover)] transition-all cursor-pointer"
          >
            <LucideSettings className="w-5 h-5 shrink-0" />
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  Settings
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
        >
          <LucideLogOut className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-center p-2 rounded-xl bg-[var(--hover)] hover:bg-[var(--hover)] hover:opacity-80 transition-all text-[var(--secondary-text)] hover:text-[var(--primary-text)]"
        >
          {isExpanded ? (
            <LucideChevronLeft className="w-4 h-4" />
          ) : (
            <LucideChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </motion.aside>
  );
};
