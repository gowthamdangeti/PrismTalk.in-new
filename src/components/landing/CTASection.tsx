import { motion } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideArrowRight, LucideSparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] opacity-15 dark:opacity-10" style={{ background: "var(--primary)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 dark:opacity-5" style={{ background: "var(--accent-cyan)" }} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.015]" style={{
        backgroundImage: `linear-gradient(var(--primary-text) 1px, transparent 1px), linear-gradient(90deg, var(--primary-text) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-4xl mx-auto text-center"
      >
        {/* Glass container */}
        <div className="glass rounded-[40px] p-12 md:p-16 relative overflow-hidden">
          {/* Inner gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent-cyan)]/5 dark:from-[var(--primary)]/10 dark:to-[var(--accent-cyan)]/10" />
          
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center"
            >
              <LucideSparkles className="w-8 h-8 text-white" />
            </motion.div>

            {/* Heading */}
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--heading)]">
                Ready to Transform
                <br />
                <span className="gradient-text">Your Interview Skills?</span>
              </h2>
              <p className="text-lg text-[var(--secondary-text)] max-w-xl mx-auto font-light">
                Join thousands who've already elevated their interview performance with AI-powered voice intelligence.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/login">
                <PremiumButton variant="primary" className="px-10 py-4 text-base group">
                  Start Free Interview
                  <LucideArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </PremiumButton>
              </Link>
              <PremiumButton variant="secondary" className="px-10 py-4 text-base">
                View Demo
              </PremiumButton>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
              {["No credit card required", "Free forever plan", "Cancel anytime"].map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-[var(--secondary-text)]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
                  {text}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
