"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ScanFace, ShieldAlert, Cpu, Laptop, Layers3 } from "lucide-react";

const TECHNOLOGIES = [
  {
    icon: ScanFace,
    title: "3D Dental Scanning (CBCT)",
    subtitle: "High-Definition 3D Diagnostics",
    description: "Our cone-beam computed tomography scanner captures three-dimensional structural scans of your teeth, bone pathways, and nerve structures in seconds. This allows us to plan surgical implant placements and orthodontics with microscopic precision.",
    benefit: "Precise surgical guidance, zero guesswork.",
  },
  {
    icon: Laptop,
    title: "Digital Smile Design",
    subtitle: "Preview Your Restorations",
    description: "Using advanced cosmetic imaging software, we capture your facial proportions and mock up your final veneers or restorations on-screen. This allows you to collaborate on the shape and shade of your smile before any work begins.",
    benefit: "Collaborative, predictable outcomes.",
  },
  {
    icon: Camera,
    title: "Intraoral Cameras",
    subtitle: "High-Resolution Real-Time Views",
    description: "These slender, pen-like cameras capture ultra-high-definition video of the hard-to-reach areas of your mouth. The images are projected onto a screen immediately, allowing you to see exactly what the dentist sees.",
    benefit: "Complete transparency and visual education.",
  },
  {
    icon: Layers3,
    title: "Digital X-Rays",
    subtitle: "Ultra-Low Radiation Diagnostic Imaging",
    description: "Our digital radiography sensors produce high-definition dental images in real-time on our digital monitors, exposing patients to up to 8% less radiation than traditional dental film x-rays.",
    benefit: "Immediate diagnostics, maximum safety.",
  },
  {
    icon: Cpu,
    title: "CAD/CAM Single-Visit Dentistry",
    subtitle: "Chairside Computer-Aided Milling",
    description: "We use digital intraoral scanners to capture a virtual impression of your tooth, and then design and mill custom porcelain crowns and inlays in-clinic, eliminating temporary crowns and secondary visits.",
    benefit: "Permanent porcelain restorations in 1 visit.",
  },
  {
    icon: ShieldAlert,
    title: "Advanced Sterilization Systems",
    subtitle: "Hospital-Grade Hygiene Safeguards",
    description: "Our clinical safety protocols rely on advanced Class B steam autoclaves and active UV/HEPA air purification. Every clinical tool undergoes rigorous chemical and thermal tracking to guarantee absolute sterility.",
    benefit: "Zero contamination, complete clinical safety.",
  },
];

export default function Technology() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="technology" className="py-24 sm:py-32 bg-brand-cream/30 border-y border-brand-muted/30 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            CLINICAL INNOVATION
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            Modern Technology. <br />
            <span className="text-brand-accent italic font-normal">Better Dental Care.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            We invest in state-of-the-art medical equipment to deliver dental procedures that are faster, safer, and completely pain-free.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Interactive Cards */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {TECHNOLOGIES.map((tech, idx) => {
              const Icon = tech.icon;
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex items-center space-x-4 focus:outline-none ${
                    isActive
                      ? "bg-brand-ivory border-brand-accent shadow-sm translate-x-2"
                      : "bg-brand-ivory/50 border-brand-muted/40 hover:border-brand-accent/30 hover:bg-brand-ivory/80"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isActive
                        ? "bg-brand-accent text-brand-ivory"
                        : "bg-brand-accent/5 text-brand-accent"
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-sans font-bold text-brand-primary text-sm sm:text-base truncate">
                      {tech.title}
                    </h3>
                    <p className="font-sans text-brand-secondary text-xs sm:text-sm mt-0.5 truncate">
                      {tech.benefit}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Display Panel */}
          <div className="lg:col-span-6 bg-brand-ivory border border-brand-muted/50 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden">
            
            {/* Background design elements */}
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-brand-accent/5 rounded-full blur-2xl" />

            <div className="relative z-10">
              {/* Dynamic content with Framer Motion fade */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-block text-brand-gold font-sans font-bold tracking-wider text-xs uppercase mb-3">
                    {TECHNOLOGIES[activeIndex].subtitle}
                  </span>
                  
                  <h3 className="font-display font-semibold text-brand-primary text-2xl mb-4">
                    {TECHNOLOGIES[activeIndex].title}
                  </h3>
                  
                  <p className="font-sans text-brand-secondary text-base leading-relaxed mb-6">
                    {TECHNOLOGIES[activeIndex].description}
                  </p>

                  <div className="bg-brand-cream/50 border border-brand-muted/40 rounded-xl p-4 flex items-center space-x-3 mb-6">
                    <span className="w-2 h-2 rounded-full bg-brand-accent shrink-0" />
                    <p className="font-sans text-sm font-semibold text-brand-primary">
                      Patient Benefit: <span className="font-normal text-brand-secondary">{TECHNOLOGIES[activeIndex].benefit}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Screen mockup/image display */}
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-muted/30">
              <Image
                src="/images/tech_scanning.jpg"
                alt="3D Dental scanning and Digital Smile Design"
                fill
                sizes="(max-w-7xl) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 hover:bg-transparent transition-colors duration-300" />
              {/* Corner targeting indicators to give a 'scanning/UI' look */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-brand-accent/80" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-brand-accent/80" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-brand-accent/80" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-brand-accent/80" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
