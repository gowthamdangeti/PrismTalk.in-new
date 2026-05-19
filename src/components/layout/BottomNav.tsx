import { motion } from "framer-motion";
import { 
  LucideLayoutDashboard, 
  LucideMic2, 
  LucideUsers, 
  LucideLineChart, 
  LucideUser 
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { icon: LucideLayoutDashboard, label: "Home", href: "/dashboard" },
  { icon: LucideMic2, label: "Interview", href: "/mock-interview" },
  { icon: LucideUsers, label: "GD", href: "/gd-simulator" },
  { icon: LucideLineChart, label: "Stats", href: "/placement-score" },
  { icon: LucideUser, label: "Profile", href: "/settings" },
];

export const BottomNav = () => {
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50 glass rounded-[24px] p-2 flex items-center justify-between shadow-2xl border-[var(--border)]"
    >
      {items.map((item) => {
        const isActive = location.pathname === item.href;
        return (
          <Link key={item.label} to={item.href} className="flex-1 relative">
            <div className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 relative z-10",
              isActive ? "text-white" : "text-[var(--secondary-text)]"
            )}>
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            </div>
            {isActive && (
              <motion.div
                layoutId="bottom-nav-active"
                className="absolute inset-0 bg-primary rounded-2xl z-0"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </Link>
        );
      })}
    </motion.nav>
  );
};
