import { motion } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { LucideArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[var(--primary)]/15 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[var(--accent-cyan)]/12 blur-[100px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
          Start Your AI <br />
          <span className="bg-gradient-to-r from-[var(--primary)] via-[var(--accent-cyan)] to-white bg-clip-text text-transparent">
            Interview Journey
          </span>
        </h2>

        <p className="text-xl text-[var(--secondary-text)] max-w-2xl">
          Master your interview skills with AI-powered voice intelligence and real-time feedback.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/login?signup=true">
            <PremiumButton variant="primary" className="px-8 py-4 text-lg">
              Get Started
              <LucideArrowRight className="w-5 h-5" />
            </PremiumButton>
          </Link>
          <Link to="/login">
            <PremiumButton variant="secondary" className="px-8 py-4 text-lg">
              Try Mock Interview
            </PremiumButton>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
