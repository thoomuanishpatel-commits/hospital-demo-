"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    question: "How often should I visit the dentist?",
    answer: "We recommend that most patients schedule a checkup and professional cleaning every 6 months. Patients with active periodontal (gum) concerns or higher decay susceptibility may benefit from visiting every 3 to 4 months.",
  },
  {
    question: "Do you offer emergency dental appointments?",
    answer: "Yes, we prioritize same-day emergency appointments for patient cases involving dental trauma, severe discomfort, swelling, or broken restorations. Please call our clinic immediately if you have an urgent dental emergency.",
  },
  {
    question: "How long does a dental consultation take?",
    answer: "A standard comprehensive consultation takes approximately 45 to 60 minutes. This includes necessary digital X-rays, intraoral scans, a thorough clinical exam, gum health screening, and discussion of any treatment options.",
  },
  {
    question: "Do you offer teeth whitening?",
    answer: "Yes, we offer professional teeth whitening. We provide custom-fabricated take-home trays as well as our high-strength chairside whitening treatments, which can brighten your smile by up to 8 shades in just one visit.",
  },
  {
    question: "Do you provide dental implants?",
    answer: "Yes, we provide complete in-house dental implant services. Dr. Harris specializes in high-precision titanium implant placements, 3D surgical planning, bone grafting, and matching porcelain crowns.",
  },
  {
    question: "Do you treat children?",
    answer: "Yes, we treat children! We provide pediatric care and orthodontic checks, focusing on creating positive, gentle, and stress-free experiences that teach kids healthy oral care habits.",
  },
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept and file claims for most major dental PPO insurance plans. Our concierge billing specialists will verify your benefits and give you full cost estimates prior to any clinical procedures.",
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book easily online by filling out our scheduling form on this website, or by calling our concierge desk directly at +1 (617) 555-0189. We look forward to welcoming you to our studio.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 sm:py-32 bg-brand-ivory relative z-10">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            QUESTIONS & ANSWERS
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            Frequently Asked Questions. <br />
            <span className="text-brand-accent italic font-normal">Answers for Your Peace of Mind.</span>
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4 divide-y divide-brand-muted/40">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="pt-5 first:pt-0"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group py-3"
                >
                  <span className="font-sans font-bold text-brand-primary hover:text-brand-accent text-base sm:text-lg transition-colors duration-200 pr-4">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-brand-accent/5 group-hover:bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0 transition-colors duration-200">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed pb-4 pt-1">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
