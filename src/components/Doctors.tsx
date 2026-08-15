"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Award, Star } from "lucide-react";

const DOCTORS = [
  {
    image: "/images/dentist_1.jpg",
    name: "Dr. Michael Harris, DDS",
    title: "Chief Dental Surgeon & Implantologist",
    experience: "15+ Years Clinical Experience",
    bio: "Specializing in full-mouth reconstructive surgery, custom titanium dental implant placements, and bone grafting procedures.",
    credentials: "Columbia University Dental Medicine",
  },
  {
    image: "/images/dentist_2.jpg",
    name: "Dr. Emily Thompson, DDS",
    title: "Aesthetic & Cosmetic Specialist",
    experience: "12+ Years Clinical Experience",
    bio: "Renowned for custom digital smile makeovers, ultra-thin porcelain veneers, and artistic composite bonding restorations.",
    credentials: "NYU College of Dentistry",
  },
  {
    image: "/images/dentist_3.jpg",
    name: "Dr. Andrew Chen, DDS",
    title: "Orthodontist & Pediatric Lead",
    experience: "10+ Years Clinical Experience",
    bio: "Expertise in clear aligner therapy, pediatric dentistry, and interceptive orthodontic treatments for patients of all ages.",
    credentials: "Boston University Henry M. Goldman School",
  },
];

export default function Doctors() {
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
    <section id="doctors" className="py-24 sm:py-32 bg-brand-ivory relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            CLINICAL LEADERS
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            Meet Our Specialists. <br />
            <span className="text-brand-accent italic font-normal">Dedicated to Your Care.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            Our board-certified dentists bring academic excellence and years of clinical mastery to every consultation.
          </p>
        </div>

        {/* Doctor Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {DOCTORS.map((doc, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group bg-brand-cream/15 border border-brand-muted/40 hover:border-brand-accent/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Doctor Image */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-brand-cream">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  sizes="(max-w-7xl) 33vw, 95vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Subtle overlay border */}
                <div className="absolute inset-4 border border-brand-ivory/20 rounded-xl pointer-events-none" />

                {/* Experience Badge */}
                <div className="absolute bottom-4 left-4 bg-brand-primary/90 backdrop-blur-sm text-brand-ivory px-3 py-1.5 rounded-full text-xs font-sans font-semibold flex items-center space-x-1.5 shadow-sm border border-brand-muted/20">
                  <Award className="w-3.5 h-3.5 text-brand-gold stroke-[2]" />
                  <span>{doc.experience}</span>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-display font-semibold text-brand-primary text-xl sm:text-2xl mb-1">
                    {doc.name}
                  </h3>
                  
                  <p className="font-sans text-brand-accent text-sm font-semibold mb-4 leading-none">
                    {doc.title}
                  </p>
                  
                  <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mb-6">
                    {doc.bio}
                  </p>
                </div>

                <div className="border-t border-brand-muted/40 pt-4 flex items-center justify-between mt-auto">
                  <div className="text-left">
                    <span className="block text-[10px] font-sans font-bold tracking-widest text-brand-gold uppercase">
                      CREDENTIALS
                    </span>
                    <span className="font-sans text-xs font-semibold text-brand-primary leading-tight">
                      {doc.credentials}
                    </span>
                  </div>
                  <button
                    onClick={() => handleScrollTo("#appointment")}
                    className="p-2.5 rounded-full bg-brand-accent/5 hover:bg-brand-accent text-brand-accent hover:text-brand-ivory transition-all duration-300 group/btn focus:outline-none"
                    aria-label={`Book appointment with ${doc.name}`}
                  >
                    <Calendar className="w-4 h-4 transition-transform duration-300 group-hover/btn:scale-110" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Doctors Button */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => handleScrollTo("#appointment")}
            className="inline-flex items-center space-x-2 text-sm font-sans font-bold tracking-wider uppercase text-brand-primary hover:text-brand-accent transition-colors duration-200 focus:outline-none"
          >
            <span>View All Doctors & Schedule</span>
            <span className="w-8 h-[1.5px] bg-brand-primary hover:bg-brand-accent transition-colors duration-200" />
          </button>
        </div>

      </div>
    </section>
  );
}
