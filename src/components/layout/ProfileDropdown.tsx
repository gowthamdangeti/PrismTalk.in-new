import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LucideLogOut, LucideSettings, LucidePalette, LucideZap, LucideFlame, LucideTrophy, LucideX } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ProfileDropdownProps {
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  isOpen: boolean;
  onClose: () => void;
}

const userStats = {
  level: 24,
  xp: 2450,
  xpToNext: 3000,
  rank: "AI Commander",
  streak: 12,
};

export default function ProfileDropdown({ triggerRef, isOpen, onClose }: ProfileDropdownProps) {
  const user = useAuthStore((state) => state.user);
  const panelRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const calculatePosition = useCallback(() => {
    if (!triggerRef?.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);

    if (mobile) {
      setPosition({ top: 0, left: 0, width: 0 });
      return;
    }

    const panelWidth = 320;
    const gap = 8;
    let left = rect.right - panelWidth;
    if (left < 16) left = 16;
    if (left + panelWidth > window.innerWidth - 16) {
      left = window.innerWidth - panelWidth - 16;
    }

    setPosition({
      top: rect.bottom + gap,
      left,
      width: panelWidth,
    });
  }, [triggerRef]);

  useEffect(() => {
    if (isOpen) {
      calculatePosition();
      window.addEventListener("resize", calculatePosition);
      window.addEventListener("scroll", calculatePosition, true);
    }
    return () => {
      window.removeEventListener("resize", calculatePosition);
      window.removeEventListener("scroll", calculatePosition, true);
    };
  }, [isOpen, calculatePosition]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        if (triggerRef?.current && !triggerRef.current.contains(e.target as Node)) {
          onClose();
        }
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, triggerRef]);

  const displayName = user?.full_name || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const xpProgress = (userStats.xp / userStats.xpToNext) * 100;

  const content = (
    <AnimatePresence>
      {isOpen && (
        <>
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9998]"
              onClick={onClose}
            />
          )}

          {isMobile ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[9999] flex items-end justify-center"
              onClick={onClose}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div
                ref={panelRef}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg mx-auto rounded-t-3xl overflow-hidden"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderBottom: "none",
                  boxShadow: "0 -20px 60px rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex justify-center pt-3 pb-1">
                  <div className="w-10 h-1 rounded-full bg-[var(--muted-text)]/30" />
                </div>
                <div className="px-5 pb-8 max-h-[80vh] overflow-y-auto">
                  <MobilePanelContent
                    user={user}
                    displayName={displayName}
                    initials={initials}
                    xpProgress={xpProgress}
                    onClose={onClose}
                  />
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              ref={panelRef}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: "spring", damping: 25, stiffness: 400, mass: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed z-[9999] overflow-hidden rounded-2xl"
              style={{
                top: position.top,
                left: position.left,
                width: position.width,
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.03) inset, 0 1px 0 rgba(255,255,255,0.05) inset",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/[0.03] via-transparent to-[var(--accent-cyan)]/[0.02] pointer-events-none" />
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[var(--primary)]/5 blur-3xl pointer-events-none" />
              <div className="relative z-10 px-4 py-4">
                <DesktopPanelContent
                  user={user}
                  displayName={displayName}
                  initials={initials}
                  xpProgress={xpProgress}
                  onClose={onClose}
                />
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
}

function AvatarDisplay({ user, displayName, initials, size = "md" }: { user: any; displayName: string; initials: string; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-14 h-14",
  };
  const textSize = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
  };

  return (
    <div className="relative shrink-0">
      {user?.avatar_url ? (
        <img
          src={user.avatar_url}
          alt={displayName}
          className={`${sizeClasses[size]} rounded-xl object-cover ring-2 ring-[var(--border)]`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-xl flex items-center justify-center ring-2 ring-[var(--border)]`}
          style={{
            background: "linear-gradient(135deg, var(--primary)/20, var(--accent-cyan)/20)",
          }}
        >
          <span className={`${textSize[size]} font-bold text-[var(--primary)]`}>{initials}</span>
        </div>
      )}
      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[var(--card)] shadow-lg shadow-emerald-500/20" />
    </div>
  );
}

function DesktopPanelContent({ user, displayName, initials, onClose }: any) {
  const xpProgress = (2450 / 3000) * 100;

  return (
    <>
      {/* Profile Header */}
      <div className="flex items-center gap-3 mb-4">
        <AvatarDisplay user={user} displayName={displayName} initials={initials} size="md" />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-[var(--primary-text)] truncate">{displayName}</div>
          <div className="text-xs text-[var(--secondary-text)] truncate">{user?.email}</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-medium text-emerald-500">Online</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent mb-4" />

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div
          className="rounded-xl p-2.5 text-center"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-center gap-1 mb-1">
            <LucideTrophy className="w-3 h-3 text-amber-400" />
            <span className="text-sm font-bold text-[var(--primary-text)]">24</span>
          </div>
          <div className="text-[10px] text-[var(--muted-text)]">Level</div>
        </div>
        <div
          className="rounded-xl p-2.5 text-center"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-center gap-1 mb-1">
            <LucideFlame className="w-3 h-3 text-orange-400" />
            <span className="text-sm font-bold text-[var(--primary-text)]">12</span>
          </div>
          <div className="text-[10px] text-[var(--muted-text)]">Streak</div>
        </div>
        <div
          className="rounded-xl p-2.5 text-center"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-center gap-1 mb-1">
            <LucideZap className="w-3 h-3 text-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--primary-text)]">2.4k</span>
          </div>
          <div className="text-[10px] text-[var(--muted-text)]">XP</div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="mb-4 p-3 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[var(--secondary-text)]">AI Commander</span>
          <span className="text-[10px] text-[var(--muted-text)]">2,450 / 3,000 XP</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, var(--primary), var(--accent-cyan))" }}
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent mb-3" />

      {/* Menu Items */}
      <div className="flex flex-col gap-1 mb-3">
        <Link
          to="/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--secondary-text)] hover:text-[var(--primary-text)] transition-all group"
          style={{ background: "transparent" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <LucideSettings className="w-4 h-4 group-hover:text-[var(--primary)] transition-colors" />
          Settings
        </Link>
        <div
          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[var(--secondary-text)] transition-all group cursor-pointer"
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <div className="flex items-center gap-3">
            <LucidePalette className="w-4 h-4 group-hover:text-[var(--primary)] transition-colors" />
            Theme
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent mb-3" />

      {/* Sign Out */}
      <button
        onClick={() => {
          useAuthStore.getState().signOut();
          onClose();
        }}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 transition-all group"
        style={{ background: "transparent" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <LucideLogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
        Sign Out
      </button>
    </>
  );
}

function MobilePanelContent({ user, displayName, initials, onClose }: any) {
  const xpProgressVal = (2450 / 3000) * 100;

  return (
    <>
      {/* Close Handle */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <AvatarDisplay user={user} displayName={displayName} initials={initials} size="lg" />
          <div>
            <div className="text-base font-semibold text-[var(--primary-text)]">{displayName}</div>
            <div className="text-xs text-[var(--secondary-text)]">{user?.email}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-medium text-emerald-500">Online</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="p-2 rounded-xl hover:bg-[var(--hover)] transition-colors">
          <LucideX className="w-5 h-5 text-[var(--secondary-text)]" />
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="rounded-xl p-3 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <LucideTrophy className="w-4 h-4 text-amber-400" />
            <span className="text-lg font-bold text-[var(--primary-text)]">24</span>
          </div>
          <div className="text-xs text-[var(--muted-text)]">Level</div>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <LucideFlame className="w-4 h-4 text-orange-400" />
            <span className="text-lg font-bold text-[var(--primary-text)]">12</span>
          </div>
          <div className="text-xs text-[var(--muted-text)]">Streak</div>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <LucideZap className="w-4 h-4 text-[var(--primary)]" />
            <span className="text-lg font-bold text-[var(--primary-text)]">2.4k</span>
          </div>
          <div className="text-xs text-[var(--muted-text)]">XP</div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="mb-5 p-4 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[var(--secondary-text)]">AI Commander</span>
          <span className="text-xs text-[var(--muted-text)]">2,450 / 3,000 XP</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, var(--primary), var(--accent-cyan))" }}
            initial={{ width: 0 }}
            animate={{ width: `${xpProgressVal}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex flex-col gap-2 mb-4">
        <Link
          to="/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[var(--secondary-text)] hover:text-[var(--primary-text)] transition-all"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <LucideSettings className="w-5 h-5" />
          Settings
        </Link>
        <div
          className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-[var(--secondary-text)]"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-3">
            <LucidePalette className="w-5 h-5" />
            Theme
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Sign Out */}
      <button
        onClick={() => {
          useAuthStore.getState().signOut();
          onClose();
        }}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 transition-all"
        style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)" }}
      >
        <LucideLogOut className="w-5 h-5" />
        Sign Out
      </button>
    </>
  );
}
