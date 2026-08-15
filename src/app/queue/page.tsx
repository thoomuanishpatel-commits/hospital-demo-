"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { UserCheck, Clock, Calendar, Check, ArrowRight, PhoneCall, Mail } from "lucide-react";

interface Dentist {
  id: string;
  name: string;
  specialty: string;
  queuePrefix: string;
}

const TREATMENTS = [
  "General Dentistry Checkup",
  "Cosmetic Dentistry & Veneers",
  "Dental Implants Consultation",
  "Invisalign & Orthodontics",
  "Teeth Whitening Session",
  "Pediatric Dental Visit",
  "Emergency Dental Care",
];

export default function QueuePortal() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"menu" | "walk_in" | "check_in" | "book">("menu");
  const [dentists, setDentists] = useState<Dentist[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form states
  const [walkInForm, setWalkInForm] = useState({ name: "", phone: "", dentistId: "", treatment: "" });
  const [checkInForm, setCheckInForm] = useState({ phone: "", appointmentId: "" });
  const [bookForm, setBookForm] = useState({ name: "", phone: "", email: "", dentistId: "", treatment: "", date: "", time: "" });
  const [availableSlots, setAvailableSlots] = useState<{ time: string; available: boolean }[]>([]);

  useEffect(() => {
    // Load dentists
    fetch("/api/settings")
      .then((res) => res.json())
      .then(() => {
        // Also fetch dentists
        return fetch("/api/queue");
      })
      .then((res) => res.json())
      .then(() => {
        // Fetch dentists from mock endpoint or static
        setDentists([
          { id: "1", name: "Dr. Michael Harris, DDS", specialty: "Chief Dental Surgeon", queuePrefix: "A" },
          { id: "2", name: "Dr. Emily Thompson, DDS", specialty: "Aesthetic & Cosmetic Specialist", queuePrefix: "B" },
          { id: "3", name: "Dr. Andrew Chen, DDS", specialty: "Orthodontist & Pediatric Lead", queuePrefix: "C" }
        ]);
      });
  }, []);

  // Handle direct tab routing via query parameters (e.g. ?tab=book)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "book") setActiveTab("book");
      else if (tab === "walk_in") setActiveTab("walk_in");
      else if (tab === "check_in") setActiveTab("check_in");
    }
  }, []);

  // Fetch available slots when booking date/dentist changes
  useEffect(() => {
    if (bookForm.date && bookForm.dentistId) {
      fetch(`/api/appointments?date=${bookForm.date}&dentistId=${bookForm.dentistId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.slots) setAvailableSlots(data.slots);
        });
    }
  }, [bookForm.date, bookForm.dentistId]);

  const handleWalkInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(walkInForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to join queue");

      // Redirect to patient live queue tracker page
      router.push(`/queue/status/${data.queueEntry.id}`);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleCheckInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/appointments/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checkInForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to check in");

      // Redirect to patient live queue tracker page
      router.push(`/queue/status/${data.queueEntry.id}`);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to book appointment");

      setSuccessMsg(`Appointment confirmed! ID: ${data.appointment.id}. Check-in on arrival.`);
      setBookForm({ name: "", phone: "", email: "", dentistId: "", treatment: "", date: "", time: "" });
      setTimeout(() => {
        setSuccessMsg("");
        setActiveTab("menu");
      }, 5000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col justify-between py-12 px-6 sm:px-8 font-sans">
      
      {/* Brand Header */}
      <div className="text-center max-w-md mx-auto w-full mb-8">
        <div className="w-10 h-10 mx-auto flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-lg mb-3">
          A
        </div>
        <h1 className="font-sans font-extrabold tracking-widest text-brand-primary text-xl">
          AURORA DENTAL STUDIO
        </h1>
        <p className="text-xs text-brand-gold font-bold tracking-widest uppercase mt-1">
          Concierge Patient Portal
        </p>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto">
        <div className="bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 sm:p-8 shadow-sm w-full relative">
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-semibold">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-semibold flex items-start space-x-2">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {activeTab === "menu" && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h2 className="font-display font-semibold text-brand-primary text-2xl">
                  Welcome to our Clinic
                </h2>
                <p className="text-sm text-brand-secondary mt-1">
                  How can we help you today?
                </p>
              </div>

              {/* Join Queue Button */}
              <button
                onClick={() => setActiveTab("walk_in")}
                className="w-full p-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory rounded-2xl flex items-center justify-between text-left shadow-sm group focus:outline-none transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-ivory/15 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight">Join Today's Queue</h3>
                    <p className="text-xs text-brand-ivory/80 mt-0.5">For walk-in treatment today</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Check In Button */}
              <button
                onClick={() => setActiveTab("check_in")}
                className="w-full p-5 bg-brand-primary hover:bg-brand-secondary text-brand-ivory rounded-2xl flex items-center justify-between text-left shadow-sm group focus:outline-none transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-ivory/15 flex items-center justify-center shrink-0">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight">Check In</h3>
                    <p className="text-xs text-brand-ivory/80 mt-0.5">I have an appointment today</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Book Appointment Button */}
              <button
                onClick={() => setActiveTab("book")}
                className="w-full p-5 bg-brand-ivory border border-brand-muted hover:border-brand-accent text-brand-primary rounded-2xl flex items-center justify-between text-left shadow-sm group focus:outline-none transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/5 text-brand-accent flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight">Book Appointment</h3>
                    <p className="text-xs text-brand-secondary mt-0.5">Schedule a future clinical visit</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-brand-accent group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* Form: Join Walk-In Queue */}
          {activeTab === "walk_in" && (
            <form onSubmit={handleWalkInSubmit} className="space-y-5">
              <h2 className="font-display font-semibold text-brand-primary text-xl text-center mb-2">
                Join Today's Queue
              </h2>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Patient Name</label>
                <input
                  type="text"
                  required
                  value={walkInForm.name}
                  onChange={(e) => setWalkInForm({ ...walkInForm, name: e.target.value })}
                  placeholder="e.g., Sarah Mitchell"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={walkInForm.phone}
                  onChange={(e) => setWalkInForm({ ...walkInForm, phone: e.target.value })}
                  placeholder="e.g., (617) 555-0189"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Select Dentist</label>
                <select
                  required
                  value={walkInForm.dentistId}
                  onChange={(e) => setWalkInForm({ ...walkInForm, dentistId: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  <option value="" disabled>Select dentist</option>
                  {dentists.map((d) => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Treatment / Care</label>
                <select
                  required
                  value={walkInForm.treatment}
                  onChange={(e) => setWalkInForm({ ...walkInForm, treatment: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  <option value="" disabled>Select treatment</option>
                  {TREATMENTS.map((t, idx) => (
                    <option key={idx} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("menu")}
                  className="flex-1 py-3 border border-brand-muted text-brand-primary text-sm font-semibold rounded-xl"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-brand-ivory border-t-transparent rounded-full animate-spin" /> : "Join Queue"}
                </button>
              </div>
            </form>
          )}

          {/* Form: Check In */}
          {activeTab === "check_in" && (
            <form onSubmit={handleCheckInSubmit} className="space-y-5">
              <h2 className="font-display font-semibold text-brand-primary text-xl text-center mb-2">
                Check In for Appointment
              </h2>
              <p className="text-xs text-brand-secondary text-center mb-4">
                Enter your registered phone number or unique Appointment ID to check in.
              </p>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={checkInForm.phone}
                  onChange={(e) => setCheckInForm({ phone: e.target.value, appointmentId: "" })}
                  placeholder="e.g., (617) 555-0189"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-brand-muted/50"></div>
                <span className="flex-shrink mx-4 text-brand-secondary/50 text-[10px] font-bold uppercase tracking-wider">OR</span>
                <div className="flex-grow border-t border-brand-muted/50"></div>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Appointment ID</label>
                <input
                  type="text"
                  value={checkInForm.appointmentId}
                  onChange={(e) => setCheckInForm({ phone: "", appointmentId: e.target.value })}
                  placeholder="e.g., a8c6b732-..."
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("menu")}
                  className="flex-1 py-3 border border-brand-muted text-brand-primary text-sm font-semibold rounded-xl"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading || (!checkInForm.phone && !checkInForm.appointmentId)}
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-secondary text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center disabled:opacity-50"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-brand-ivory border-t-transparent rounded-full animate-spin" /> : "Check In"}
                </button>
              </div>
            </form>
          )}

          {/* Form: Book Appointment */}
          {activeTab === "book" && (
            <form onSubmit={handleBookSubmit} className="space-y-4">
              <h2 className="font-display font-semibold text-brand-primary text-xl text-center mb-2">
                Schedule Appointment
              </h2>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  value={bookForm.name}
                  onChange={(e) => setBookForm({ ...bookForm, name: e.target.value })}
                  placeholder="e.g., Sarah Mitchell"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={bookForm.phone}
                    onChange={(e) => setBookForm({ ...bookForm, phone: e.target.value })}
                    placeholder="(617) 555-0189"
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={bookForm.email}
                    onChange={(e) => setBookForm({ ...bookForm, email: e.target.value })}
                    placeholder="sarah@example.com"
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Dentist</label>
                <select
                  required
                  value={bookForm.dentistId}
                  onChange={(e) => setBookForm({ ...bookForm, dentistId: e.target.value, date: "", time: "" })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                >
                  <option value="" disabled>Select dentist</option>
                  {dentists.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Treatment</label>
                <select
                  required
                  value={bookForm.treatment}
                  onChange={(e) => setBookForm({ ...bookForm, treatment: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                >
                  <option value="" disabled>Select treatment</option>
                  {TREATMENTS.map((t, idx) => (
                    <option key={idx} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Date</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={bookForm.date}
                    onChange={(e) => setBookForm({ ...bookForm, date: e.target.value, time: "" })}
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Time Slot</label>
                  <select
                    required
                    disabled={!bookForm.date || !bookForm.dentistId}
                    value={bookForm.time}
                    onChange={(e) => setBookForm({ ...bookForm, time: e.target.value })}
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-2 text-sm focus:outline-none disabled:opacity-50"
                  >
                    <option value="" disabled>Select time</option>
                    {availableSlots.map((s) => (
                      <option key={s.time} value={s.time} disabled={!s.available}>
                        {s.time} {s.available ? "" : "— Booked"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("menu")}
                  className="flex-1 py-2.5 border border-brand-muted text-brand-primary text-sm font-semibold rounded-xl"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading || !bookForm.time}
                  className="flex-1 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center disabled:opacity-50"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-brand-ivory border-t-transparent rounded-full animate-spin" /> : "Request Book"}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>

      {/* Info footer */}
      <div className="mt-8 text-center max-w-md mx-auto w-full border-t border-brand-muted/40 pt-4">
        <p className="text-xs text-brand-secondary font-medium">
          45 Newbury Street, Back Bay, Boston, MA 02116
        </p>
        <div className="flex justify-center space-x-6 mt-2 text-xs font-bold text-brand-accent">
          <a href="tel:+16175550189" className="flex items-center space-x-1 hover:underline">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>+1 (617) 555-0189</span>
          </a>
          <a href="mailto:concierge@luminadental.com" className="flex items-center space-x-1 hover:underline">
            <Mail className="w-3.5 h-3.5" />
            <span>concierge@luminadental.com</span>
          </a>
        </div>
      </div>

    </div>
  );
}
