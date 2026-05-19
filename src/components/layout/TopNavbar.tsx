import { 
  LucideSearch, 
  LucideBell
} from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";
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
    <div className="flex items-center justify-between px-6 py-3 glass shadow-[var(--shadow-atmospheric)] rounded-[16px]">
      <div className="relative group w-full max-w-md">
        <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-text)] group-focus-within:text-[var(--primary)] transition-colors" />
        <input 
          type="text" 
          placeholder="Search for interviews, replays, or analytics..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] outline-none transition-all text-sm text-[var(--primary-text)] placeholder:text-[var(--placeholder)]"
        />
      </div>

      <div className="flex items-center gap-3">
        <PremiumButton variant="ghost" className="p-2 rounded-xl text-[var(--primary-text)]">
          <LucideBell className="w-5 h-5" />
        </PremiumButton>
        <ThemeToggle />
        <div className="w-px h-6 bg-[var(--border)] mx-1" />
        <div className="flex items-center gap-3 pl-1">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-[var(--primary-text)]">{loading ? '...' : displayName}</div>
            <div className="text-xs text-[var(--secondary-text)]">Pro Account</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[var(--surface)] flex items-center justify-center border border-[var(--border)] overflow-hidden cursor-pointer hover:border-[var(--primary)] transition-colors">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={displayName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-bold text-[var(--primary-text)]">{initials}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
