"use client";

import Link from "next/link";
import { Clock, Stethoscope, Shield, ArrowRight } from "lucide-react";

export default function PortalHub() {
  const cards = [
    {
      title: "Patient Concierge",
      subtitle: "For Patients",
      description: "Schedule clinical appointments, check in on arrival, register walk-ins, or track your live waiting ticket.",
      icon: Clock,
      href: "/queue",
      buttonText: "Enter Patient Portal",
      color: "border-brand-accent/25 hover:border-brand-accent",
      btnColor: "bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory",
    },
    {
      title: "Doctor Cockpit",
      subtitle: "For Doctors",
      description: "Access your medical dashboard, call waiting patients to treatment rooms, and manage today's schedule.",
      icon: Stethoscope,
      href: "/doctor/login",
      buttonText: "Access Doctor Terminal",
      color: "border-brand-gold/30 hover:border-brand-gold",
      btnColor: "bg-brand-primary text-brand-ivory hover:bg-brand-secondary",
    },
    {
      title: "Staff & Management",
      subtitle: "For Reception & Owners",
      description: "Manage clinic opening settings, monitor daily calendars, check in appointments, and print lobby QR signage.",
      icon: Shield,
      href: "/admin/login",
      buttonText: "Open Staff Console",
      color: "border-brand-primary/10 hover:border-brand-primary/40",
      btnColor: "bg-brand-ivory border border-brand-muted hover:border-brand-accent text-brand-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col justify-between py-16 px-6 sm:px-8 font-sans select-none relative">
      
      {/* Decorative Background Grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle, #0B131A 1.5px, transparent 1.5px)`,
        backgroundSize: "32px 32px"
      }} />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto w-full relative z-10 mb-8">
        <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-xl mb-3 shadow-sm border border-brand-muted/20">
          A
        </div>
        <h1 className="font-sans font-black tracking-widest text-brand-primary text-2xl">
          AURORA DENTAL STUDIO
        </h1>
        <p className="text-xs text-brand-gold font-bold tracking-widest uppercase mt-1">
          Unified Portal Gateway
        </p>
      </div>

      {/* Main Grid Selector */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto relative z-10 my-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className={`bg-brand-cream/30 border rounded-3xl p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-md ${card.color}`}
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/5 text-brand-accent flex items-center justify-center mb-6 border border-brand-muted/40">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase block mb-1">
                    {card.subtitle}
                  </span>
                  <h3 className="font-display font-semibold text-brand-primary text-xl mb-3">
                    {card.title}
                  </h3>
                  <p className="text-xs text-brand-secondary leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none cursor-pointer`}
                >
                  <span>{card.buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center max-w-md mx-auto w-full border-t border-brand-muted/40 pt-6 mt-8 relative z-10">
        <p className="text-xs text-brand-secondary font-medium">
          Aurora Dental Studio • 45 Newbury Street, Back Bay, Boston, MA 02116
        </p>
        <Link href="/" className="inline-block text-xs font-bold text-brand-accent hover:underline mt-2">
          Back to Homepage
        </Link>
      </div>

    </div>
  );
}
