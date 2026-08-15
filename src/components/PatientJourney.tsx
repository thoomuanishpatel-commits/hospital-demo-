"use client";

import { motion } from "framer-motion";
import { CalendarRange, Speech, ClipboardSignature, Smile } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: CalendarRange,
    title: "Book",
    description: "Easily schedule your initial consultation online or call our concierge desk.",
  },
  {
    num: "02",
    icon: Speech,
    title: "Consult",
    description: "Meet your clinical specialist to examine, scan, and discuss your oral health goals.",
  },
  {
    num: "03",
    icon: ClipboardSignature,
    title: "Personalize",
    description: "Receive a tailored dental treatment plan complete with full cost breakdowns.",
  },
  {
    num: "04",
    icon: Smile,
    title: "Smile",
    description: "Experience your gentle treatment and enjoy confident, healthy, and luminous results.",
  },
];

export default function PatientJourney() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  } as any;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <section className="py-24 sm:py-32 bg-brand-cream/30 border-y border-brand-muted/30 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            YOUR EXPERIENCE
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            An Effortless Patient Journey. <br />
            <span className="text-brand-accent italic font-normal">Designed for Your Comfort.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            We prioritize transparency and convenience, ensuring a smooth, stress-free clinical visit.
          </p>
        </div>

        {/* Stepper Timeline Container */}
        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-[70px] left-[12%] right-[12%] h-[1.5px] bg-brand-muted/60 z-0 pointer-events-none" />

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative flex flex-col items-center text-center group z-10"
              >
                {/* Step Number Circle */}
                <div className="absolute -top-6 bg-brand-ivory text-brand-gold text-[10px] font-sans font-extrabold px-2.5 py-1 rounded-full border border-brand-muted/55 group-hover:border-brand-gold transition-colors duration-300 shadow-sm leading-none">
                  {step.num}
                </div>

                {/* Icon Circle */}
                <div className="w-20 h-20 rounded-full bg-brand-ivory border-2 border-brand-muted hover:border-brand-accent text-brand-accent group-hover:text-brand-ivory group-hover:bg-brand-accent shadow-sm flex items-center justify-center transition-all duration-300 mb-6">
                  <Icon className="w-8 h-8 stroke-[1.25] transition-transform duration-300 group-hover:scale-105" />
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-brand-primary text-lg sm:text-xl mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-brand-secondary text-sm leading-relaxed px-4 md:px-2">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
