import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { LucideQuote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    avatar: "SC",
    content: "PrismTalk AI completely transformed my interview preparation. The mock interviews felt so real that when I had my actual Google interview, I was completely prepared. Landed the offer!",
  },
  {
    name: "Rahul Sharma",
    role: "Product Manager at Meta",
    avatar: "RS",
    content: "The GD Simulator is incredible. I was always nervous in group discussions, but after practicing with the AI bots, I learned to speak confidently and structure my thoughts better.",
  },
  {
    name: "Emily Rodriguez",
    role: "Data Scientist at Amazon",
    avatar: "ER",
    content: "The Replay AI Coach is like having a personal interview coach available 24/7. The timestamped feedback helped me identify and fix nervous habits I didn't even know I had.",
  },
  {
    name: "David Kim",
    role: "ML Engineer at OpenAI",
    avatar: "DK",
    content: "Pressure Mode prepared me for the toughest interviews. The stress-inducing AI personas simulated real high-stakes environments perfectly. Worth every penny.",
  },
  {
    name: "Priya Patel",
    role: "Frontend Developer at Stripe",
    avatar: "PP",
    content: "The daily challenges made interview prep fun and addictive. I went from dreading interviews to actually enjoying the practice sessions. My confidence skyrocketed.",
  },
  {
    name: "James Wilson",
    role: "Solutions Architect at AWS",
    avatar: "JW",
    content: "The placement readiness score gave me a clear roadmap of what to improve. Within 3 months, I went from 60% to 92% readiness. The analytics are incredibly detailed.",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 px-6 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Loved by thousands <br />
            <span className="text-[var(--text-secondary)]">of successful candidates.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col gap-6 p-8">
                <LucideQuote className="w-8 h-8 text-primary/30" />
                <p className="text-[var(--text-secondary)] leading-relaxed flex-1">
                  {testimonial.content}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-voice flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold">{testimonial.name}</span>
                    <span className="text-sm text-[var(--text-secondary)]">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
