import { LucideSearch, LucideBell } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuthStore } from "@/store/authStore";

export const TopNavbar = () => {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);

  const displayName = user?.full_name || user?.email?.split('@')[0] || 'User';
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center justify-between px-4 py-3 glass rounded-2xl transition-colors duration-500">
      <div className="relative group w-full max-w-md">
        <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-text)] group-focus-within:text-[var(--primary)] transition-colors" />
        <input 
          type="text" 
          placeholder="Search interviews, replays, analytics..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)]/50 outline-none transition-all text-sm text-[var(--primary-text)] placeholder:text-[var(--placeholder)]"
        />
      </div>

      <div className="flex items-center gap-3 ml-4">
        <button className="relative p-2.5 rounded-xl text-[var(--secondary-text)] hover:text-[var(--primary-text)] hover:bg-[var(--hover)] transition-all">
          <LucideBell className="w-5 h-5" />
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--primary)]" />
        </button>
        <ThemeToggle />
        <div className="w-px h-6 bg-[var(--border)] mx-1" />
        <div className="flex items-center gap-3 pl-1">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold text-[var(--primary-text)]">{loading ? '...' : displayName}</div>
            <div className="text-xs text-[var(--secondary-text)]">Pro Account</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent-cyan)]/20 border border-[var(--border)] flex items-center justify-center cursor-pointer hover:border-[var(--primary)]/30 transition-colors">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={displayName} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <span className="text-xs font-bold text-[var(--primary)]">{initials}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
