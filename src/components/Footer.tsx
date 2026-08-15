"use client";

import Link from "next/link";
import { ArrowUp, Shield } from "lucide-react";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <footer className="bg-brand-primary text-brand-ivory pt-20 pb-10 border-t border-brand-muted/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-brand-muted/10">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="inline-flex items-center space-x-2 mb-6 group focus:outline-none"
              >
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  A
                </div>
                <span className="font-sans font-extrabold tracking-wider text-brand-ivory text-lg">
                  AURORA <span className="font-light text-brand-ivory/60">DENTAL</span>
                </span>
              </a>
              <p className="font-sans text-brand-ivory/70 text-sm leading-relaxed max-w-sm mb-6">
                Experience advanced, personalized dental care combining clinical expertise, cutting-edge technology, and patient-first hospitality.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-brand-ivory/5 hover:bg-brand-accent hover:text-brand-ivory text-brand-ivory/60 flex items-center justify-center transition-colors duration-200" aria-label="Instagram">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-ivory/5 hover:bg-brand-accent hover:text-brand-ivory text-brand-ivory/60 flex items-center justify-center transition-colors duration-200" aria-label="Facebook">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-ivory/5 hover:bg-brand-accent hover:text-brand-ivory text-brand-ivory/60 flex items-center justify-center transition-colors duration-200" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0 -2-2 2 2 0 0 0 -2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-xs text-brand-gold tracking-widest uppercase mb-6">
              QUICK LINKS
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Doctors", href: "#doctors" },
                { label: "Technology", href: "#technology" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Appointment", href: "#appointment" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-sans text-sm text-brand-ivory/60 hover:text-brand-ivory transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Treatments */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-xs text-brand-gold tracking-widest uppercase mb-6">
              TREATMENTS
            </h4>
            <ul className="space-y-4">
              {[
                "General Dentistry",
                "Cosmetic Veneers",
                "Dental Implants",
                "Invisalign Aligners",
                "Teeth Whitening",
                "Pediatric Care",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#treatments"
                    onClick={(e) => handleNavClick(e, "#treatments")}
                    className="font-sans text-sm text-brand-ivory/60 hover:text-brand-ivory transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Portal Services (NEW) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-bold text-xs text-brand-gold tracking-widest uppercase mb-6">
              CLINIC PORTALS
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Portal Access Hub", href: "/login" },
                { label: "Online Booking", href: "/queue?tab=book" },
                { label: "Lobby Reception", href: "/queue" },
                { label: "Lobby TV Display", href: "/display" },
                { label: "Doctor Console", href: "/doctor/login" },
                { label: "Staff Dashboard", href: "/admin/login" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-brand-ivory/60 hover:text-brand-ivory transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Location/Hours */}
          <div className="lg:col-span-3">
            <h4 className="font-sans font-bold text-xs text-brand-gold tracking-widest uppercase mb-6">
              CONTACT INFO
            </h4>
            <p className="font-sans text-sm text-brand-ivory/60 leading-relaxed mb-4">
              45 Newbury Street, 2nd Floor<br />
              Boston, MA 02116
            </p>
            <p className="font-sans text-sm text-brand-ivory/60 mb-6">
              Phone: +1 (617) 555-0189<br />
              Email: concierge@luminadental.com
            </p>
            <div className="flex items-center space-x-2 text-xs font-sans text-brand-gold bg-brand-ivory/5 border border-brand-ivory/10 rounded-lg p-3 max-w-[240px]">
              <Shield className="w-4 h-4 text-brand-gold shrink-0" />
              <span>ADA Certified Clinic</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-sans text-brand-ivory/40 space-y-4 md:space-y-0">
          
          {/* Copyright */}
          <div>
            <p className="italic mb-1 text-brand-ivory/50">
              "Creating healthier smiles, one patient at a time."
            </p>
            <p>
              © {new Date().getFullYear()} Aurora Dental Studio. All rights reserved.
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex space-x-6">
            <a href="#" className="hover:text-brand-ivory transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-ivory transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-brand-ivory transition-colors">Accessibility Policy</a>
          </div>

          {/* Scroll to top */}
          <a
            href="#"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-brand-ivory/5 border border-brand-ivory/10 hover:bg-brand-accent hover:border-brand-accent text-brand-ivory flex items-center justify-center transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </a>

        </div>

      </div>
    </footer>
  );
}
