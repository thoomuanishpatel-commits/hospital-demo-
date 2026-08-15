"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as any;

  const itemVariants = {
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

  const floatingVariants = {
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
    animateDelayed: {
      y: [0, 8, 0],
      transition: {
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  } as any;

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-brand-ivory overflow-hidden"
    >
      {/* Decorative subtle background vectors for warmth */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-radial-gradient from-brand-accent/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left side: Content */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Small Label */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-4"
            >
              <span className="w-6 h-[1.5px] bg-brand-gold" />
              <span>Advanced Dental Care</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-semibold tracking-tight text-brand-primary text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6"
            >
              Your Smile Deserves <br />
              <span className="text-brand-accent italic font-normal">Exceptional Care.</span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-brand-secondary text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            >
              Personalized dental care combining advanced digital diagnostic technology, experienced specialists, and a warm, comfortable, patient-first environment.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-10"
            >
              <button
                onClick={() => handleScrollTo("#appointment")}
                className="px-8 py-4 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-base font-sans font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => handleScrollTo("#treatments")}
                className="px-8 py-4 border border-brand-muted hover:border-brand-primary text-brand-primary text-base font-sans font-bold rounded-full transition-all duration-300 flex items-center justify-center space-x-2 bg-transparent hover:bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
              >
                Explore Treatments
              </button>
            </motion.div>

            {/* Trust Indicator */}
            <motion.div
              variants={itemVariants}
              className="flex items-center space-x-4 border-t border-brand-muted/40 pt-6"
            >
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-brand-gold text-brand-gold stroke-none"
                  />
                ))}
              </div>
              <div className="h-6 w-[1px] bg-brand-muted" />
              <div className="flex items-center space-x-2">
                <span className="font-sans text-sm font-semibold text-brand-primary">
                  Trusted by 2,000+ patients
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              </div>
            </motion.div>
          </motion.div>

          {/* Right side: Image + Floating Elements */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Background design accents around the image */}
            <div className="absolute inset-4 border border-brand-gold/30 rounded-2xl -rotate-3 z-0" />
            <div className="absolute inset-4 bg-brand-cream/40 rounded-2xl rotate-3 z-0" />

            {/* Main Image */}
            <div className="relative z-10 w-full max-w-[450px] aspect-[3/4] sm:aspect-[3/4] lg:aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-brand-muted/20">
              <Image
                src="/images/hero_consultation.jpg"
                alt="Patient consultation at Aurora Dental Studio"
                fill
                priority
                sizes="(max-w-7xl) 40vw, 90vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Info Element 1 */}
            <motion.div
              variants={floatingVariants}
              animate="animate"
              className="absolute top-12 -left-6 z-20 bg-brand-ivory/95 backdrop-blur-sm border border-brand-muted/50 rounded-2xl p-4 shadow-lg flex items-center space-x-3 max-w-[170px]"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-semibold text-base text-brand-primary leading-none">
                  15+ Years
                </p>
                <p className="font-sans text-xs text-brand-secondary mt-1">
                  Experienced Care
                </p>
              </div>
            </motion.div>

            {/* Floating Info Element 2 */}
            <motion.div
              variants={floatingVariants}
              animate="animateDelayed"
              className="absolute bottom-16 -right-6 z-20 bg-brand-ivory/95 backdrop-blur-sm border border-brand-muted/50 rounded-2xl p-4 shadow-lg flex flex-col max-w-[150px] text-center"
            >
              <p className="font-display font-semibold text-2xl text-brand-gold leading-none mb-1">
                99.4%
              </p>
              <p className="font-sans text-xs text-brand-secondary">
                Patient Satisfaction
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
