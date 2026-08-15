"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const CATEGORIES = [
  {
    id: "whitening",
    name: "Teeth Whitening",
    subtitle: "Advanced Stain Removal",
    description: "Eliminates decades of staining from coffee, tea, and natural aging. Our office-strength whitening achieves results up to 8 shades brighter in under an hour.",
    beforeFilter: "sepia(0.6) saturate(0.8) brightness(0.85) contrast(0.95)",
    beforeLabel: "Stained (A3 Shade)",
    afterLabel: "Whitened (B1 Shade)",
  },
  {
    id: "veneers",
    name: "Porcelain Veneers",
    subtitle: "Full Smile Reconstruction",
    description: "Custom-made, ultra-thin porcelain shells bonded to the front of teeth to mask minor cracks, spaces, chips, and developmental blemishes.",
    beforeFilter: "sepia(0.3) saturate(0.8) brightness(0.9) contrast(0.9) blur(0.5px)",
    beforeLabel: "Chipped & Stained",
    afterLabel: "Porcelain Veneers",
  },
  {
    id: "ortho",
    name: "Clear Aligners",
    subtitle: "Invisalign Alignment System",
    description: "Discrete, clear orthodontic aligners that gently reposition crowded teeth, close gaps, and optimize your bite profile over a 6 to 12-month timeline.",
    beforeFilter: "sepia(0.2) saturate(0.9) brightness(0.92) contrast(1.05) hue-rotate(-10deg)",
    beforeLabel: "Crowded Spacing",
    afterLabel: "Aligned Bite",
  },
  {
    id: "makeover",
    name: "Smile Makeover",
    subtitle: "Combined Aesthetic Restorations",
    description: "A complete smile rejuvenation combining teeth whitening, porcelain bonding, and minor gum contouring to deliver natural, confident aesthetics.",
    beforeFilter: "sepia(0.5) saturate(0.7) brightness(0.88) contrast(1) hue-rotate(-20deg)",
    beforeLabel: "Aesthetic Deficiencies",
    afterLabel: "Rejuvenated Smile",
  },
];

export default function BeforeAfter() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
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

  const handleMouseMove = (e: MouseEvent) => {
    if (!isSliding) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isSliding) return;
    handleMove(e.touches[0].clientX);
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
    <section className="py-24 sm:py-32 bg-brand-cream/30 border-y border-brand-muted/30 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
            CLINICAL CASE STUDIES
          </div>
          <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight">
            Smile Transformations. <br />
            <span className="text-brand-accent italic font-normal">Real Patient Results.</span>
          </h2>
          <p className="font-sans text-brand-secondary text-sm sm:text-base leading-relaxed mt-4">
            Browse smile results across cosmetic, orthodontic, and whitening treatments.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat);
                  setSliderPosition(50);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-sans font-semibold transition-all duration-300 focus:outline-none ${
                  isActive
                    ? "bg-brand-accent text-brand-ivory shadow-sm"
                    : "bg-brand-ivory text-brand-secondary hover:text-brand-primary border border-brand-muted/40"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Slider & Description Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={containerRef}
              className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden shadow-lg border border-brand-muted select-none cursor-ew-resize"
              onMouseDown={() => setIsSliding(true)}
              onTouchStart={() => setIsSliding(true)}
            >
              {/* After Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/images/smile_after.jpg"
                  alt="Transformed smile result"
                  fill
                  className="object-cover"
                  draggable={false}
                />
                <div className="absolute bottom-4 right-4 bg-brand-accent/95 backdrop-blur-sm text-brand-ivory px-3 py-1.5 rounded-full text-xs font-sans font-bold shadow-md z-20">
                  {activeCategory.afterLabel}
                </div>
              </div>

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-y-0 left-0 w-full h-full overflow-hidden z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                <div className="absolute inset-0 w-full aspect-[3/2] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                  <Image
                    src="/images/smile_after.jpg"
                    alt="Original smile state"
                    fill
                    style={{ filter: activeCategory.beforeFilter }}
                    className="object-cover"
                    draggable={false}
                  />
                </div>
                <div className="absolute bottom-4 left-4 bg-brand-primary/95 backdrop-blur-sm text-brand-ivory px-3 py-1.5 rounded-full text-xs font-sans font-bold shadow-md z-20">
                  {activeCategory.beforeLabel}
                </div>
              </div>

              {/* Slider Handle */}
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
          </div>

          {/* Right Column: Treatment Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-brand-gold font-sans font-bold tracking-wider text-xs uppercase mb-3">
              {activeCategory.subtitle}
            </span>
            <h3 className="font-display font-semibold text-brand-primary text-2xl sm:text-3xl leading-tight mb-4">
              {activeCategory.name} Case Study
            </h3>
            <p className="font-sans text-brand-secondary text-base leading-relaxed mb-6">
              {activeCategory.description}
            </p>
            
            <div className="border-t border-brand-muted/40 pt-6 flex items-center space-x-8">
              <div>
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  BEFORE CLINIC
                </span>
                <span className="font-sans text-sm font-semibold text-brand-primary">
                  {activeCategory.beforeLabel.split(" (")[0]}
                </span>
              </div>
              <div className="h-8 w-[1px] bg-brand-muted" />
              <div>
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  AFTER CLINIC
                </span>
                <span className="font-sans text-sm font-semibold text-brand-accent">
                  {activeCategory.afterLabel}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
