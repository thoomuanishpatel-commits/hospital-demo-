"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    rating: 5,
    quote: "The entire experience was incredibly comfortable. The clinic feels more like a luxury hotel than a dentist. The team explained everything clearly using digital scans and made me feel completely at ease.",
    author: "Sarah M.",
    treatment: "Dental Implants",
  },
  {
    rating: 5,
    quote: "I am absolutely thrilled with my porcelain veneers. Dr. Thompson is a true artist—she listened to exactly what I wanted and made my teeth look incredibly natural. My confidence has soared.",
    author: "James L.",
    treatment: "Cosmetic Makeover",
  },
  {
    rating: 5,
    quote: "My kids actually enjoy coming here! The pediatric team is incredibly gentle and patient. The technology is amazing, too—no traditional gag-inducing impressions, just quick digital scans.",
    author: "Rebecca H.",
    treatment: "Pediatric Orthodontics",
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as any;

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  } as any;

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-brand-ivory relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            PATIENT REVIEWS
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            What Our Patients Say. <br />
            <span className="text-brand-accent italic font-normal">Stories of Confidence.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            Read authentic reviews from patients who experienced our high-end dental treatments.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-brand-cream/15 border border-brand-muted/40 rounded-2xl p-8 relative flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Quote Icon */}
                <Quote className="absolute right-8 top-8 w-8 h-8 text-brand-gold/15 rotate-180 stroke-[1]" />

                {/* Stars */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-brand-gold text-brand-gold stroke-none"
                    />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="font-sans text-brand-primary text-sm sm:text-base leading-relaxed italic mb-8 relative z-10">
                  "{t.quote}"
                </p>
              </div>

              {/* Author & Treatment */}
              <div className="border-t border-brand-muted/40 pt-4 flex items-center justify-between">
                <div>
                  <span className="block font-sans font-bold text-brand-primary text-sm sm:text-base">
                    {t.author}
                  </span>
                  <span className="block font-sans text-xs text-brand-accent font-semibold uppercase tracking-wider mt-0.5">
                    {t.treatment}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
