"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const HIGHLIGHTS = [
  "Personalized treatment plans tailored to your goals",
  "Experienced, board-certified dental professionals",
  "Modern, state-of-the-art diagnostic technology",
  "Relaxing, comfortable, patient-focused experience",
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as any;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="about" className="py-24 sm:py-32 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with offsets */}
          <motion.div
            className="lg:col-span-6 relative flex justify-center items-center order-last lg:order-first"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Elegant luxury framing */}
            <div className="absolute inset-4 border border-brand-gold/30 rounded-2xl rotate-2 z-0" />
            
            <div className="relative z-10 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-brand-muted/20">
              <Image
                src="/images/clinic_interior.jpg"
                alt="Aurora Dental Studio luxury interior waiting lobby"
                fill
                sizes="(max-w-7xl) 50vw, 95vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Editorial Text */}
          <motion.div
            className="lg:col-span-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Tagline label */}
            <motion.div
              variants={itemVariants}
              className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-4"
            >
              OUR PHILOSOPHY
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={itemVariants}
              className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-[1.2] mb-6"
            >
              Where Advanced Dentistry <br />
              <span className="text-brand-accent italic font-normal">Meets Genuine Care.</span>
            </motion.h2>

            {/* Body text */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-brand-secondary text-base leading-relaxed mb-6"
            >
              At Aurora Dental Studio, we believe visiting the dentist should be a relaxing and comfortable experience. Our Boston clinic blends experienced medical professionals with the latest digital dental technologies to deliver precise, pain-free treatments customized for you.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="font-sans text-brand-secondary text-base leading-relaxed mb-8"
            >
              Whether you are looking to enhance your smile, replace missing teeth, or maintain healthy teeth for life, our gentle clinical specialists are here to guide you at every step.
            </motion.p>

            {/* Highlights List */}
            <motion.div variants={itemVariants} className="space-y-4 mb-10">
              {HIGHLIGHTS.map((highlight, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="font-sans text-sm sm:text-base font-semibold text-brand-primary">
                    {highlight}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 text-brand-accent hover:text-brand-accent-hover text-sm font-sans font-bold transition-all duration-300 group"
              >
                <span>Learn More About Our Clinic</span>
                <span className="w-8 h-[1.5px] bg-brand-accent group-hover:w-12 transition-all duration-300" />
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
