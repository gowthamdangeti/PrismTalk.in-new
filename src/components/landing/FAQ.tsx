import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { LucideChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How does the AI Mock Interview work?",
    answer: "Our AI uses advanced voice recognition and natural language processing to conduct realistic mock interviews. It analyzes your responses in real-time, providing feedback on confidence, clarity, content, and delivery. You can choose from various interview types including technical, behavioral, and case interviews.",
  },
  {
    question: "Can I practice for specific companies?",
    answer: "Absolutely! We have interview simulations tailored for top companies like Google, Meta, Amazon, Microsoft, and more. Each simulation is designed to match the specific interview style and question patterns of that company.",
  },
  {
    question: "How accurate is the feedback?",
    answer: "Our AI has been trained on thousands of successful interview recordings and continuously learns from user data. The feedback covers multiple dimensions including voice clarity, confidence levels, content relevance, and body language cues (if camera is enabled). Users report 94% accuracy in predicting actual interview performance.",
  },
  {
    question: "Is my data secure and private?",
    answer: "Yes, we take privacy very seriously. All interview recordings are encrypted and stored securely. You have full control over your data and can delete it at any time. We never share your personal data or interview content with third parties.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time with no questions asked. If you cancel, you'll continue to have access until the end of your billing period. We also offer a 14-day money-back guarantee.",
  },
  {
    question: "Do you offer team or enterprise plans?",
    answer: "Yes, we offer custom enterprise plans for teams, educational institutions, and recruitment agencies. These include team analytics, custom interview scenarios, API access, and dedicated support. Contact our sales team for more information.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Frequently asked <br />
            <span className="text-[var(--text-secondary)]">questions.</span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <LucideChevronDown className="w-5 h-5 text-[var(--text-secondary)]" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
