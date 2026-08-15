"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Check, Calendar } from "lucide-react";

export default function FeaturedTreatment() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    if (position >= 0 && position <= 100) {
      setSliderPosition(position);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isSliding) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isSliding) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsSliding(false);
  };

  useEffect(() => {
    if (isSliding) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isSliding]);

  return (
    <section className="py-24 sm:py-32 bg-brand-ivory relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-6">
            <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
              FLAGSHIP TREATMENT
            </div>
            
            <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight mb-6">
              Transform Your Smile With <br />
              <span className="text-brand-accent italic font-normal">Modern Cosmetic Dentistry.</span>
            </h2>
            
            <p className="font-sans text-brand-secondary text-base leading-relaxed mb-6">
              A confident smile is a powerful asset. Our aesthetic dentists specialize in digital smile design, combining artistry with advanced clinical science to design a custom smile that complements your natural features.
            </p>

            <p className="font-sans text-brand-secondary text-base leading-relaxed mb-8">
              Using conservative porcelain restorations, we can resolve spacing, staining, chips, or alignment issues in as few as two clinical visits.
            </p>

            {/* Benefits Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Digital Smile Design preview",
                "Ultra-thin porcelain veneers",
                "Minimally-invasive procedures",
                "Custom shade-matching",
                "Natural-looking results",
                "Long-lasting durability",
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/5 flex items-center justify-center text-brand-accent shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="font-sans text-sm sm:text-base font-semibold text-brand-primary">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#appointment"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-base font-sans font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group focus:outline-none"
            >
              <span>Book a Smile Consultation</span>
              <Calendar className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right Column: Interactive Before/After Whitening Slider */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* The Comparison Slider Container */}
            <div
              ref={containerRef}
              className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden shadow-xl border border-brand-muted select-none cursor-ew-resize"
              onMouseDown={() => setIsSliding(true)}
              onTouchStart={() => setIsSliding(true)}
            >
              {/* After State (Background image) */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/images/smile_after.jpg"
                  alt="Smile After Cosmetic Restoration"
                  fill
                  className="object-cover"
                  draggable={false}
                />
                <div className="absolute bottom-4 right-4 bg-brand-accent/95 backdrop-blur-sm text-brand-ivory px-3 py-1.5 rounded-full text-xs font-sans font-bold shadow-md z-20">
                  AFTER
                </div>
              </div>

              {/* Before State (Clipped Overlay Image) */}
              <div
                className="absolute inset-y-0 left-0 w-full h-full overflow-hidden z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                <div className="absolute inset-0 w-full aspect-[3/2] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                  <Image
                    src="/images/smile_after.jpg"
                    alt="Smile Before Restoration"
                    fill
                    style={{ filter: "sepia(0.6) saturate(0.8) brightness(0.9) contrast(0.95)" }}
                    className="object-cover"
                    draggable={false}
                  />
                </div>
                <div className="absolute bottom-4 left-4 bg-brand-primary/95 backdrop-blur-sm text-brand-ivory px-3 py-1.5 rounded-full text-xs font-sans font-bold shadow-md z-20">
                  BEFORE
                </div>
              </div>

              {/* Slider Handle Divider */}
              <div
                className="absolute inset-y-0 z-30 w-1 bg-brand-ivory cursor-ew-resize flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-10 h-10 rounded-full bg-brand-ivory text-brand-accent shadow-lg flex items-center justify-center border-2 border-brand-accent hover:scale-105 active:scale-95 transition-transform duration-200">
                  <div className="flex space-x-0.5">
                    <span className="block w-0.5 h-3 bg-brand-accent" />
                    <span className="block w-0.5 h-3 bg-brand-accent" />
                  </div>
                </div>
              </div>
            </div>

            {/* Instruction caption */}
            <p className="font-sans text-xs sm:text-sm text-brand-secondary italic mt-4 text-center">
              Drag the center divider to preview teeth whitening and cosmetic results
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
