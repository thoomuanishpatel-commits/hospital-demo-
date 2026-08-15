"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Technology", href: "#technology" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // navbar height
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-4 bg-brand-ivory/90 backdrop-blur-md shadow-sm border-b border-brand-muted/40"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-brand-accent/50 rounded-lg p-1"
        >
          <div className="relative w-8 h-8 flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
            A
            <div className="absolute inset-0 bg-brand-gold opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </div>
          <span className="font-sans font-extrabold tracking-wider text-brand-primary text-base sm:text-lg">
            AURORA <span className="font-light text-brand-secondary">DENTAL</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="relative text-sm font-sans font-medium text-brand-secondary hover:text-brand-accent transition-colors duration-200 group focus:outline-none focus:text-brand-accent"
            >
              {item.label}
              <span className="absolute bottom-[-4px] left-0 w-full h-[1.5px] bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* Call to Action (Desktop) */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link
            href="/login"
            className="text-sm font-sans font-semibold text-brand-secondary hover:text-brand-accent transition-colors duration-200 focus:outline-none"
          >
            Portal Hub
          </Link>
          <a
            href="#appointment"
            onClick={(e) => handleNavClick(e, "#appointment")}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-sans font-semibold rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex lg:hidden items-center space-x-4">
          <Link
            href="/login"
            className="text-xs font-sans font-bold text-brand-accent hover:underline mr-1 focus:outline-none"
          >
            Portal Hub
          </Link>
          <a
            href="#appointment"
            onClick={(e) => handleNavClick(e, "#appointment")}
            className="px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-xs font-sans font-semibold rounded-full shadow-sm"
          >
            Book
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-brand-primary hover:text-brand-accent transition-colors duration-200 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-x-0 top-[73px] bottom-0 bg-brand-ivory z-40 transition-all duration-300 ease-in-out lg:hidden flex flex-col px-8 py-10 border-t border-brand-muted/40 overflow-y-auto ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col space-y-6">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-lg font-sans font-semibold text-brand-primary hover:text-brand-accent transition-colors duration-200"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-brand-muted/40">
          <p className="text-xs text-brand-secondary font-sans font-medium mb-4">
            AESTHETIC & IMPLANT SPECIALISTS
          </p>
          <a
            href="tel:+16175550189"
            className="block text-lg font-sans font-bold text-brand-accent mb-4"
          >
            +1 (617) 555-0189
          </a>
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center block py-3 border border-brand-muted hover:border-brand-accent text-brand-primary font-sans font-bold rounded-xl transition-colors duration-300 mb-3 focus:outline-none"
          >
            Portal Login Hub
          </Link>
          <a
            href="#appointment"
            onClick={(e) => handleNavClick(e, "#appointment")}
            className="w-full text-center block py-4 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory font-sans font-bold rounded-xl transition-colors duration-300"
          >
            Book An Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
