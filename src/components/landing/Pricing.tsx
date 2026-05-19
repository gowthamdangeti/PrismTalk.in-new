import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideCheck, LucideCrown } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "5 mock interviews per month",
      "Basic GD simulator",
      "Placement readiness score",
      "Daily challenges",
      "Email support",
    ],
    popular: false,
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For serious interview prep",
    features: [
      "Unlimited mock interviews",
      "Advanced GD simulator with bots",
      "Replay AI Coach",
      "Pressure Mode",
      "STAR Method Coach",
      "Priority support",
    ],
    popular: true,
    cta: "Get Pro",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For teams and institutions",
    features: [
      "Everything in Pro",
      "Team analytics dashboard",
      "Custom interview scenarios",
      "API access",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Simple, transparent <br />
            <span className="text-[var(--text-secondary)]">pricing for everyone.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                >
                  <div className="flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-voice text-white text-xs font-semibold">
                    <LucideCrown className="w-3 h-3" />
                    Most Popular
                  </div>
                </motion.div>
              )}
              <GlassCard
                className={`h-full flex flex-col p-8 ${
                  plan.popular
                    ? "gradient-border border-2 border-primary/20"
                    : ""
                }`}
              >
                <div className="flex flex-col gap-2 mb-6">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  {plan.period !== "forever" && (
                    <span className="text-[var(--text-secondary)]">
                      /{plan.period}
                    </span>
                  )}
                </div>

                <ul className="flex flex-col gap-4 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <LucideCheck className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/login?signup=true">
                  <PremiumButton
                    variant={plan.popular ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.cta}
                  </PremiumButton>
                </Link>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
