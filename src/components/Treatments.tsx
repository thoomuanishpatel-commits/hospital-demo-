"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Layers,
  Smile,
  Heart,
  Activity,
  Sun,
  Clock,
  ArrowRight,
} from "lucide-react";

const TREATMENTS = [
  {
    icon: ShieldCheck,
    title: "General Dentistry",
    description: "Routine checkups, preventive hygiene, digital cleanings, and oral health maintenance.",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Bespoke smile makeovers, porcelain veneers, and minor aesthetic bondings.",
  },
  {
    icon: Layers,
    title: "Dental Implants",
    description: "Natural-looking, secure, and long-lasting titanium tooth replacements.",
  },
  {
    icon: Smile,
    title: "Orthodontics",
    description: "Invisalign clear aligners and modern solutions for straighter, healthier smiles.",
  },
  {
    icon: Heart,
    title: "Pediatric Dentistry",
    description: "Gentle, stress-free, and educational dental visits designed for children.",
  },
  {
    icon: Activity,
    title: "Root Canal Treatment",
    description: "Advanced micro-dentistry designed to preserve your natural teeth painlessly.",
  },
  {
    icon: Sun,
    title: "Teeth Whitening",
    description: "Professional, medically-supervised whitening for a dramatically brighter smile.",
  },
  {
    icon: Clock,
    title: "Emergency Dentistry",
    description: "Fast, responsive medical care when unexpected dental complications arise.",
  },
];

export default function Treatments() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  } as any;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  } as any;

  return (
    <section id="treatments" className="py-24 sm:py-32 bg-brand-cream/30 border-y border-brand-muted/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            OUR SPECIALTIES
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            Complete Dental Care, <br />
            <span className="text-brand-accent italic font-normal">All in One Place.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            We provide a comprehensive range of clinical services tailored to your oral health and aesthetic goals.
          </p>
        </div>

        {/* Grid Layout */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {TREATMENTS.map((treatment, index) => {
            const Icon = treatment.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative bg-brand-ivory hover:bg-brand-ivory border border-brand-muted/50 hover:border-brand-accent/50 rounded-2xl p-8 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/5 group-hover:bg-brand-accent text-brand-accent group-hover:text-brand-ivory flex items-center justify-center transition-colors duration-300 mb-6">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-brand-primary text-lg sm:text-xl mb-3">
                    {treatment.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-brand-secondary text-sm leading-relaxed mb-6">
                    {treatment.description}
                  </p>
                </div>

                {/* Learn More Link */}
                <a
                  href="#appointment"
                  className="inline-flex items-center space-x-1 text-xs font-sans font-bold tracking-wider uppercase text-brand-accent group-hover:text-brand-accent-hover transition-colors duration-200 mt-auto"
                >
                  <span>Book Consult</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
