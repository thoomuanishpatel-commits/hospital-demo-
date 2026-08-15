"use client";

import { useState } from "react";
import { Phone, Mail, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

const TREATMENTS = [
  "General Dentistry Checkup",
  "Cosmetic Dentistry & Veneers",
  "Dental Implants Consultation",
  "Invisalign & Orthodontics",
  "Teeth Whitening Session",
  "Pediatric Dental Visit",
  "Emergency Dental Care",
];

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    treatment: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [createdAppointment, setCreatedAppointment] = useState<any>(null);
  const [submitError, setSubmitError] = useState("");

  const getDentistIdForTreatment = (treatmentName: string): string => {
    if (treatmentName.includes("Cosmetic") || treatmentName.includes("Whitening") || treatmentName.includes("Veneers")) return "2";
    if (treatmentName.includes("Orthodontics") || treatmentName.includes("Pediatric") || treatmentName.includes("Invisalign")) return "3";
    return "1";
  };

  const getTimeSlotForSelection = (selection: string): string => {
    if (selection === "morning") return "09:00";
    if (selection === "midday") return "12:00";
    return "15:00";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    
    const payload = {
      patientName: formData.name,
      phone: formData.phone,
      email: formData.email,
      treatment: formData.treatment || TREATMENTS[0],
      dentistId: getDentistIdForTreatment(formData.treatment || TREATMENTS[0]),
      date: formData.date,
      time: getTimeSlotForSelection(formData.time),
    };

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to book appointment");
      }

      setCreatedAppointment(data.appointment);
      setIsSubmitted(true);
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="appointment" className="py-24 sm:py-32 bg-brand-ivory relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Conversion Copy */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-brand-gold font-sans font-bold tracking-widest text-xs uppercase mb-3">
              SCHEDULE TODAY
            </span>
            
            <h2 className="font-display font-semibold tracking-tight text-brand-primary text-3xl sm:text-4xl leading-tight mb-6">
              Ready for a Healthier, <br />
              <span className="text-brand-accent italic font-normal">More Confident Smile?</span>
            </h2>
            
            <p className="font-sans text-brand-secondary text-base leading-relaxed mb-8">
              Take the first step toward advanced, custom dental care. Select a preferred date and time, and our clinic concierge team will reach out to confirm your reservation details.
            </p>

            {/* Direct contact items */}
            <div className="space-y-6">
              <a
                href="tel:+16175550189"
                className="flex items-center space-x-4 p-4 rounded-xl border border-brand-muted/40 hover:border-brand-accent/30 bg-brand-cream/10 hover:bg-brand-cream/35 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-brand-accent/5 group-hover:bg-brand-accent text-brand-accent group-hover:text-brand-ivory flex items-center justify-center transition-colors duration-300">
                  <Phone className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-wider uppercase">
                    CALL CONCIERGE
                  </span>
                  <span className="font-sans font-bold text-brand-primary text-base sm:text-lg">
                    +1 (617) 555-0189
                  </span>
                </div>
              </a>

              <a
                href="mailto:concierge@luminadental.com"
                className="flex items-center space-x-4 p-4 rounded-xl border border-brand-muted/40 hover:border-brand-accent/30 bg-brand-cream/10 hover:bg-brand-cream/35 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-brand-accent/5 group-hover:bg-brand-accent text-brand-accent group-hover:text-brand-ivory flex items-center justify-center transition-colors duration-300">
                  <Mail className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <span className="block text-[10px] font-sans font-bold text-brand-gold tracking-wider uppercase">
                    EMAIL INQUIRIES
                  </span>
                  <span className="font-sans font-semibold text-brand-primary text-base">
                    concierge@luminadental.com
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Scheduling Form */}
          <div className="lg:col-span-7 bg-brand-cream/30 border border-brand-muted/50 rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden w-full">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold">
                    {submitError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Sarah Mitchell"
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary placeholder:text-brand-secondary/40 font-sans focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., (617) 555-0189"
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary placeholder:text-brand-secondary/40 font-sans focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., sarah@example.com"
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary placeholder:text-brand-secondary/40 font-sans focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Treatment Select */}
                  <div>
                    <label htmlFor="treatment" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Preferred Service
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      required
                      value={formData.treatment}
                      onChange={handleChange}
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary font-sans focus:outline-none transition-colors duration-200"
                    >
                      <option value="" disabled>Select a treatment</option>
                      {TREATMENTS.map((t, idx) => (
                        <option key={idx} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Date */}
                  <div>
                    <label htmlFor="date" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary font-sans focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label htmlFor="time" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                      Preferred Time
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary font-sans focus:outline-none transition-colors duration-200"
                    >
                      <option value="" disabled>Select a time slot</option>
                      <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                      <option value="midday">Midday (12:00 PM - 3:00 PM)</option>
                      <option value="afternoon">Afternoon (3:00 PM - 6:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-sans font-bold text-brand-primary uppercase tracking-wider mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dental needs or any specific requests..."
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-3 text-sm text-brand-primary placeholder:text-brand-secondary/40 font-sans focus:outline-none transition-colors duration-200 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory font-sans font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center space-x-2 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-brand-ivory border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Request Appointment</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success State */
              <div className="py-8 px-4 flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="w-12 h-12 text-brand-accent mb-4 animate-bounce" />
                <h3 className="font-display font-semibold text-brand-primary text-xl mb-2">
                  Appointment Confirmed!
                </h3>
                <p className="font-sans text-brand-secondary text-xs max-w-sm mb-6">
                  Thank you, <span className="font-bold text-brand-primary">{formData.name}</span>. Your slot is reserved for <span className="font-semibold text-brand-accent">{formData.date}</span>. Issue ticket details:
                </p>
                
                {/* Visual Ticket card (No QR Code) */}
                <div className="border border-brand-muted bg-white p-6 rounded-2xl flex flex-col items-center justify-between text-center w-full max-w-[260px] shadow-sm mb-6">
                  <span className="block text-[9px] font-sans font-bold text-brand-gold tracking-widest uppercase mb-2">
                    CONFIRMATION TICKET
                  </span>
                  
                  <span className="block text-[8px] font-bold text-brand-secondary/60 uppercase">
                    Appointment Queue ID
                  </span>
                  <span className="block font-display font-black text-brand-accent text-3xl tracking-tight my-1">
                    {createdAppointment?.queueId || "Pending"}
                  </span>
                  
                  <div className="h-[1px] w-full bg-brand-muted/30 my-3" />
                  
                  <div className="text-[10px] text-brand-secondary space-y-1">
                    <p><span className="font-bold text-brand-primary">Scheduled Time:</span> {createdAppointment?.time}</p>
                    <p><span className="font-bold text-brand-primary">Date:</span> {createdAppointment?.date}</p>
                  </div>
                  
                  <span className="block text-[9px] text-brand-secondary/80 italic mt-3 leading-tight">
                    Save this ID. Show it to your doctor or receptionist on arrival.
                  </span>
                </div>

                <div className="w-full max-w-xs bg-brand-ivory border border-brand-muted/60 rounded-xl p-4 flex items-center space-x-3 text-left">
                  <Calendar className="w-4 h-4 text-brand-accent shrink-0" />
                  <div>
                    <span className="block text-[9px] font-sans font-bold text-brand-gold uppercase tracking-wider">
                      RESERVATION PREVIEW
                    </span>
                    <span className="font-sans text-xs font-semibold text-brand-primary">
                      {formData.treatment}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      date: "",
                      time: "",
                      treatment: "",
                      message: "",
                    });
                  }}
                  className="mt-6 text-[10px] font-sans font-bold tracking-wider uppercase text-brand-accent hover:text-brand-accent-hover transition-colors focus:outline-none"
                >
                  Submit Another Request
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
