import { LucideSearch, LucideBell, LucideChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuthStore } from "@/store/authStore";
import { useState, useRef } from "react";
import ProfileDropdown from "./ProfileDropdown";

export const TopNavbar = () => {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const [showDropdown, setShowDropdown] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const displayName = user?.full_name || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const greeting =
    new Date().getHours() < 12
      ? "Good morning"
      : new Date().getHours() < 18
        ? "Good afternoon"
        : "Good evening";

  return (
    <>
      <div className="flex items-center justify-between px-4 py-3 glass rounded-2xl transition-colors duration-500">
        {/* Left - Greeting */}
        <div className="hidden lg:block">
          <h2 className="text-sm font-semibold text-[var(--primary-text)]">
            {greeting}, {loading ? "..." : displayName}
          </h2>
          <p className="text-xs text-[var(--secondary-text)]">
            Ready for your next interview session
          </p>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative group">
            <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-text)] group-focus-within:text-[var(--primary)] transition-colors" />
            <input
              type="text"
              placeholder="Search interviews, analytics..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)]/50 outline-none transition-all text-sm text-[var(--primary-text)] placeholder:text-[var(--placeholder)]"
            />
          </div>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-2">
          {/* AI Activity Indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--success)]/10 border border-[var(--success)]/20">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-[var(--success)]" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-[var(--success)] animate-ping" />
            </div>
            <span className="text-xs font-medium text-[var(--success)]">AI Active</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl text-[var(--secondary-text)] hover:text-[var(--primary-text)] hover:bg-[var(--hover)] transition-all">
            <LucideBell className="w-5 h-5" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--primary)]" />
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Profile Trigger */}
          <button
            ref={triggerRef}
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-[var(--hover)] transition-all"
          >
            <div className="relative">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={displayName}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-[var(--border)]"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent-cyan)]/20 border border-[var(--border)] flex items-center justify-center">
                  <span className="text-xs font-bold text-[var(--primary)]">
                    {initials}
                  </span>
                </div>
              )}
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[var(--card)]" />
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-semibold text-[var(--primary-text)] leading-tight">
                {loading ? "..." : displayName}
              </div>
              <div className="text-xs text-[var(--secondary-text)]">
                {user?.email || "Loading..."}
              </div>
            </div>
            <LucideChevronDown
              className={`w-4 h-4 text-[var(--secondary-text)] transition-transform duration-300 ${
                showDropdown ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Profile Dropdown (Portal) */}
      <ProfileDropdown
        triggerRef={triggerRef}
        isOpen={showDropdown}
        onClose={() => setShowDropdown(false)}
      />
    </>
  );
};
