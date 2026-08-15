"use client";

import { useState } from "react";
import { Printer, Download, Globe } from "lucide-react";

export default function AdminQRGenerator() {
  const [hostUrl, setHostUrl] = useState("http://localhost:3001");
  const [selectedUse, setSelectedUse] = useState("reception");
  
  const useCases = [
    {
      id: "reception",
      title: "Lobby Reception - Join Queue",
      endpoint: "/queue",
      description: "Display at the front reception desk. Patients scan this using their phone cameras to register as a walk-in and join today's waiting list.",
      badge: "Scan to Join Queue",
    },
    {
      id: "waiting",
      title: "Waiting Room - Check In",
      endpoint: "/queue?tab=check_in",
      description: "Display in the main waiting area lounge. Allows patients who already arrived and booked online to check in using their phone numbers.",
      badge: "Scan to Check In",
    },
    {
      id: "booking",
      title: "Appointment Booking - Schedule",
      endpoint: "/queue?tab=book",
      description: "Display on print media, posters, or business cards. Directs patients to the online slot reservation form.",
      badge: "Scan to Schedule Appointment",
    },
  ];

  const activeUseCase = useCases.find((u) => u.id === selectedUse) || useCases[0];
  const targetUrl = `${hostUrl}${activeUseCase.endpoint}`;
  
  // High-resolution public QR API url
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(targetUrl)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display font-semibold text-3xl text-brand-primary leading-tight">
          Lobby QR Code Generator
        </h2>
        <p className="text-sm text-brand-secondary mt-1">
          Generate, download, and print physical signs to place around the clinic rooms.
        </p>
      </div>

      {/* Configuration portal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Settings Column */}
        <div className="lg:col-span-7 bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="space-y-6">
            <h3 className="font-display font-semibold text-lg text-brand-primary border-b border-brand-muted/40 pb-3">
              QR Code Configuration
            </h3>

            {/* Host Domain Input */}
            <div>
              <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">
                Clinic Host Domain
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-secondary/40">
                  <Globe className="w-4 h-4" />
                </div>
                <input
                  type="url"
                  value={hostUrl}
                  onChange={(e) => setHostUrl(e.target.value)}
                  placeholder="e.g. https://auroradental.com"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <span className="text-[10px] text-brand-secondary/70 mt-1 block">
                * Ensures the generated QR codes point to your live website hostname.
              </span>
            </div>

            {/* Target Use Case */}
            <div>
              <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">
                Target Display Action
              </label>
              <div className="space-y-3">
                {useCases.map((uc) => (
                  <label
                    key={uc.id}
                    className={`flex items-start space-x-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedUse === uc.id
                        ? "bg-brand-ivory border-brand-accent shadow-sm"
                        : "bg-brand-ivory/50 border-brand-muted/40 hover:bg-brand-ivory/80"
                    }`}
                  >
                    <input
                      type="radio"
                      name="useCase"
                      checked={selectedUse === uc.id}
                      onChange={() => setSelectedUse(uc.id)}
                      className="mt-1 text-brand-accent focus:ring-brand-accent"
                    />
                    <div>
                      <span className="block font-sans font-bold text-brand-primary text-sm">
                        {uc.title}
                      </span>
                      <span className="block text-xs text-brand-secondary mt-1">
                        {uc.description}
                      </span>
                      <span className="inline-block font-mono text-[10px] bg-brand-cream text-brand-accent font-semibold px-2 py-0.5 rounded mt-2">
                        Route: {uc.endpoint}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Preview Panel Column */}
        <div className="lg:col-span-5 bg-brand-ivory border border-brand-muted rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center shadow-sm relative text-center">
          
          <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-4">
            LIVE SIGN PREVIEW
          </span>

          {/* Printable Layout Sheet */}
          <div className="border border-brand-muted bg-white p-6 rounded-2xl w-full max-w-[280px] shadow-inner mb-6 print:border-none print:shadow-none">
            <div className="border-4 border-brand-primary p-4 rounded-xl flex flex-col items-center justify-between text-center bg-white aspect-[3/4] text-brand-primary">
              <div className="w-6 h-6 flex items-center justify-center rounded-full bg-brand-accent text-white font-display font-semibold text-xs mb-2">
                A
              </div>
              <h4 className="font-sans font-black tracking-wider text-xs uppercase leading-none">
                AURORA DENTAL
              </h4>
              <p className="text-[9px] font-semibold text-brand-gold uppercase tracking-widest mt-1 mb-3">
                {activeUseCase.badge}
              </p>

              {/* QR Image Wrapper */}
              <div className="relative w-40 h-40 border border-brand-muted bg-white flex items-center justify-center p-2 rounded-lg">
                <img
                  src={qrCodeImageUrl}
                  alt="Signage QR Code"
                  className="w-full h-full object-contain"
                  draggable={false}
                />
              </div>

              <span className="block text-[8px] font-sans text-brand-secondary/60 mt-3 select-all leading-tight">
                {targetUrl}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="w-full grid grid-cols-2 gap-3">
            <button
              onClick={handlePrint}
              className="py-3 border border-brand-muted hover:border-brand-primary text-brand-primary text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
            >
              <Printer className="w-4 h-4" />
              <span>Print Poster</span>
            </button>
            <a
              href={qrCodeImageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
            >
              <Download className="w-4 h-4" />
              <span>Get Image</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
