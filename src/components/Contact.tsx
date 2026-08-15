import { MapPin, Phone, Mail, Clock, Compass } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-brand-cream/30 border-y border-brand-muted/30 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Details & Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3 block">
                VISIT OUR STUDIO
              </span>
              
              <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight mb-8">
                Where to Find Us. <br />
                <span className="text-brand-accent italic font-normal">Our Boston Location.</span>
              </h2>

              {/* Information Cards */}
              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/5 text-brand-accent flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-brand-primary text-sm uppercase tracking-wider">
                      CLINIC ADDRESS
                    </h3>
                    <p className="font-sans text-brand-secondary text-base mt-1">
                      45 Newbury Street, 2nd Floor<br />
                      Boston, MA 02116
                    </p>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/5 text-brand-accent flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-brand-primary text-sm uppercase tracking-wider">
                      TELEPHONE & EMAIL
                    </h3>
                    <p className="font-sans text-brand-secondary text-base mt-1">
                      Phone: <a href="tel:+16175550189" className="text-brand-primary font-semibold hover:text-brand-accent transition-colors">+1 (617) 555-0189</a><br />
                      Email: <a href="mailto:concierge@luminadental.com" className="text-brand-primary font-semibold hover:text-brand-accent transition-colors">concierge@luminadental.com</a>
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/5 text-brand-accent flex items-center justify-center shrink-0 mt-1">
                    <Clock className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-brand-primary text-sm uppercase tracking-wider">
                      OPENING HOURS
                    </h3>
                    <p className="font-sans text-brand-secondary text-base mt-1">
                      Monday – Saturday: 9:00 AM – 6:00 PM<br />
                      Sunday: <span className="text-brand-gold font-semibold uppercase tracking-wider text-xs">Closed</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Action */}
            <div className="pt-8 border-t border-brand-muted/40 mt-8">
              <a
                href="https://maps.google.com/?q=45+Newbury+Street,+Boston,+MA+02116"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 bg-brand-primary hover:bg-brand-secondary text-brand-ivory text-sm font-sans font-bold rounded-xl transition-all duration-300 shadow-sm"
              >
                <Compass className="w-4 h-4" />
                <span>Get Directions via Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stylized map design */}
          <div className="lg:col-span-7 relative w-full h-[400px] lg:h-auto min-h-[350px] bg-brand-primary border border-brand-muted/50 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between p-8 sm:p-10 text-brand-ivory select-none">
            {/* Dynamic visual grid/map graphic background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
              backgroundImage: `
                radial-gradient(circle, #FAF9F6 1px, transparent 1px),
                linear-gradient(to right, rgba(250,249,246,0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(250,249,246,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px, 40px 40px, 40px 40px",
              backgroundPosition: "center"
            }} />

            {/* Concentric radar rings centered around Boston site */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-brand-ivory/10 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border border-brand-ivory/15 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] border border-brand-ivory/20 rounded-full pointer-events-none" />

            {/* Target Pin dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-brand-gold border-2 border-brand-primary"></span>
              </span>
              <div className="mt-2 bg-brand-ivory text-brand-primary text-[10px] font-sans font-bold px-2 py-0.5 rounded shadow-md border border-brand-muted">
                AURORA DENTAL
              </div>
            </div>

            {/* Stylized UI overlay elements for that premium tech feel */}
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  COORDINATES
                </span>
                <span className="font-mono text-xs text-brand-ivory/80">
                  42.3514° N, 71.0772° W
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  NEIGHBORHOOD
                </span>
                <span className="font-sans text-xs font-semibold text-brand-ivory/80">
                  Back Bay, Boston
                </span>
              </div>
            </div>

            <div className="relative z-10 flex justify-between items-end mt-auto pt-24">
              <div>
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  METRO STATION
                </span>
                <span className="font-sans text-xs text-brand-ivory/80">
                  Copley Square (Green Line)
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase">
                  PARKING
                </span>
                <span className="font-sans text-xs text-brand-ivory/80">
                  Valet & Garage nearby
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
