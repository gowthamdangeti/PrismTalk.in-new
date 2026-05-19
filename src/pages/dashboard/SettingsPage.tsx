import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { MinimalInput } from "@/components/ui/MinimalInput";
import { 
  LucideUser, 
  LucideBell, 
  LucideShield,
  LucideCreditCard,
  LucideMoon,
  LucideSun,
  LucideLogOut
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function SettingsPage() {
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
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--heading)]">Settings</h1>
          <p className="text-[var(--secondary-text)]">Manage your account and preferences</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl">
        <GlassCard className="flex flex-col gap-6" hover={false}>
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <LucideUser className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-bold text-[var(--card-title)]">Profile Settings</h3>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center text-white text-2xl font-bold">
                {user?.avatar_url ? (
                  <img src={user.avatar_url} alt={displayName} className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  initials
                )}
              </div>
              <div>
                <PremiumButton variant="secondary" className="text-sm text-[var(--primary-text)]">
                  Change Photo
                </PremiumButton>
              </div>
            </div>

            <MinimalInput label="Full Name" defaultValue={loading ? '' : displayName} />
            <MinimalInput label="Email" type="email" defaultValue={loading ? '' : user?.email || ''} />
            <MinimalInput label="Phone" type="tel" placeholder="+91 98765 43210" />
            
            <PremiumButton variant="primary" className="w-full mt-2">
              Save Changes
            </PremiumButton>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col gap-6" hover={false}>
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <LucideBell className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-bold text-[var(--card-title)]">Notifications</h3>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { label: "Email notifications", description: "Receive updates about your progress" },
              { label: "Push notifications", description: "Get notified on your device" },
              { label: "Daily reminders", description: "Remind me to practice daily" },
              { label: "Weekly reports", description: "Receive weekly performance summary" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-[var(--hover)]">
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-sm text-[var(--primary-text)]">{item.label}</span>
                  <span className="text-xs text-[var(--secondary-text)]">{item.description}</span>
                </div>
                <button className="w-12 h-6 rounded-full bg-[var(--primary)] relative">
                  <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col gap-6" hover={false}>
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <LucideShield className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-bold text-[var(--card-title)]">Security</h3>
          </div>

          <div className="flex flex-col gap-4">
            <MinimalInput label="Current Password" type="password" placeholder="••••••••" />
            <MinimalInput label="New Password" type="password" placeholder="••••••••" />
            <MinimalInput label="Confirm Password" type="password" placeholder="••••••••" />
            
            <PremiumButton variant="primary" className="w-full mt-2">
              Update Password
            </PremiumButton>

            <div className="pt-4 border-t border-[var(--border)]">
              <PremiumButton variant="outline" className="w-full text-[var(--danger)] border-[var(--danger)]/50 hover:bg-[var(--danger)]/5">
                Enable Two-Factor Authentication
              </PremiumButton>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col gap-6" hover={false}>
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <LucideCreditCard className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-bold text-[var(--card-title)]">Subscription</h3>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent-cyan)]/10 border border-[var(--primary)]/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-[var(--primary-text)]">Pro Plan</span>
              <span className="text-2xl font-bold text-[var(--primary-text)]">$19/mo</span>
            </div>
            <p className="text-sm text-[var(--secondary-text)] mb-4">
              Your subscription renews on April 15, 2024
            </p>
            <PremiumButton variant="secondary" className="w-full text-sm text-[var(--primary-text)]">
              Manage Subscription
            </PremiumButton>
          </div>

          <PremiumButton variant="outline" className="w-full text-[var(--danger)] border-[var(--danger)]/50 hover:bg-[var(--danger)]/5">
            Cancel Subscription
          </PremiumButton>
        </GlassCard>

        <GlassCard className="lg:col-span-2 flex flex-col gap-6" hover={false}>
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <LucideSun className="w-5 h-5 text-[var(--primary)] dark:hidden" />
            <LucideMoon className="w-5 h-5 text-[var(--primary)] hidden dark:block" />
            <h3 className="font-bold text-[var(--card-title)]">Appearance</h3>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-[var(--hover)]">
            <div className="flex flex-col gap-1">
              <span className="font-bold text-[var(--primary-text)]">Dark Mode</span>
              <span className="text-xs text-[var(--secondary-text)]">Toggle between light and dark theme</span>
            </div>
            <button className="w-12 h-6 rounded-full bg-zinc-300 dark:bg-[var(--primary)] relative">
              <div className="absolute left-1 dark:right-1 dark:left-auto top-1 w-4 h-4 rounded-full bg-white transition-all" />
            </button>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2" hover={false}>
          <PremiumButton variant="outline" className="w-full text-[var(--danger)] border-[var(--danger)]/50 hover:bg-[var(--danger)]/5">
            <LucideLogOut className="w-4 h-4" /> Sign Out
          </PremiumButton>
        </GlassCard>
      </div>
    </div>
  );
}
