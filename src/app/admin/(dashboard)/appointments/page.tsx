"use client";

import { useEffect, useState } from "react";
import { Calendar, UserPlus, Search, Clock } from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  treatment: string;
  dentistId: string;
  date: string;
  time: string;
  status: 'confirmed' | 'checked_in' | 'waiting' | 'in_treatment' | 'completed' | 'cancelled' | 'no_show';
}

interface Dentist {
  id: string;
  name: string;
  specialty: string;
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

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [dentists, setDentists] = useState<Dentist[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedDentist, setSelectedDentist] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [newAppt, setNewAppt] = useState({
    patientName: "",
    phone: "",
    email: "",
    treatment: TREATMENTS[0],
    dentistId: "1",
    date: new Date().toISOString().split("T")[0],
    time: "09:00",
  });

  const fetchAppointments = async () => {
    try {
      const res = await fetch(`/api/appointments?date=${selectedDate}&admin=true`);
      if (res.ok) {
        const data = await res.json();
        setAppointments(data);
      }
      setLoading(false);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    setDentists([
      { id: "1", name: "Dr. Michael Harris", specialty: "General & Surgery" },
      { id: "2", name: "Dr. Emily Thompson", specialty: "Cosmetic & Veneers" },
      { id: "3", name: "Dr. Andrew Chen", specialty: "Orthodontics & Kids" },
    ]);
    fetchAppointments();
  }, [selectedDate]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/appointments", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) fetchAppointments();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCheckIn = async (appointmentId: string) => {
    try {
      const res = await fetch("/api/appointments/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointmentId }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to check in patient");
        return;
      }
      alert(`Patient checked in! Queue Number: ${data.queueEntry.queueNumber}`);
      fetchAppointments();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAppt),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to book appointment");
      }
      setShowAddModal(false);
      setNewAppt({
        patientName: "",
        phone: "",
        email: "",
        treatment: TREATMENTS[0],
        dentistId: "1",
        date: new Date().toISOString().split("T")[0],
        time: "09:00",
      });
      fetchAppointments();
    } catch (err: any) {
      setErrorMessage(err.message);
    }
  };

  const filtered = appointments.filter((a) => {
    const matchDentist = selectedDentist === "all" || a.dentistId === selectedDentist;
    const matchQuery =
      a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.phone.includes(searchQuery) ||
      a.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDentist && matchQuery;
  });

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-3xl text-brand-primary leading-tight">
            Appointment Bookings
          </h2>
          <p className="text-sm text-brand-secondary mt-1">
            Browse and schedule patient clinical slots.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl shadow-sm cursor-pointer self-start sm:self-center"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Add Appointment</span>
        </button>
      </div>

      {/* Filters & Search Row */}
      <div className="bg-brand-cream/30 border border-brand-muted/50 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Date Selector */}
        <div className="flex items-center space-x-3">
          <Calendar className="w-4 h-4 text-brand-gold stroke-[2]" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-1.5 text-xs text-brand-primary focus:outline-none"
          />
        </div>

        {/* Dentist filter */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-brand-secondary font-semibold">Filter Doctor:</span>
          <select
            value={selectedDentist}
            onChange={(e) => setSelectedDentist(e.target.value)}
            className="bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-1.5 text-xs text-brand-primary focus:outline-none"
          >
            <option value="all">All Doctors</option>
            {dentists.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        {/* Search Input */}
        <div className="relative max-w-xs w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-secondary/40">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search patient, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none"
          />
        </div>

      </div>

      {/* Appointment Table list */}
      <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-6 sm:p-8 shadow-sm">
        {loading ? (
          <p className="text-xs text-brand-secondary">Loading...</p>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-brand-muted text-brand-secondary font-bold uppercase tracking-wider">
                  <th className="pb-3">Time</th>
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Treatment</th>
                  <th className="pb-3">Doctor</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-muted/40">
                {filtered.map((a) => {
                  const dObj = dentists.find((d) => d.id === a.dentistId);
                  return (
                    <tr key={a.id} className="text-brand-primary">
                      <td className="py-4 font-bold text-sm flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5 text-brand-gold stroke-[2]" />
                        <span>{a.time}</span>
                      </td>
                      <td className="py-4">
                        <span className="font-semibold block">{a.patientName}</span>
                        <span className="text-[10px] text-brand-secondary">{a.phone} • {a.email}</span>
                      </td>
                      <td className="py-4 text-brand-secondary">{a.treatment}</td>
                      <td className="py-4">{dObj ? dObj.name : "Unassigned"}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold border ${
                          a.status === "confirmed"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                            : a.status === "checked_in" || a.status === "waiting"
                            ? "bg-brand-accent/5 text-brand-accent border-brand-accent/10 animate-pulse"
                            : a.status === "completed"
                            ? "bg-blue-50 text-blue-700 border-blue-100"
                            : "bg-red-50 text-red-600 border-red-100"
                        }`}>
                          {a.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="inline-flex space-x-2">
                          {a.status === "confirmed" && (
                            <button
                              onClick={() => handleCheckIn(a.id)}
                              className="px-2.5 py-1 bg-brand-primary hover:bg-brand-secondary text-brand-ivory rounded font-semibold text-[10px] cursor-pointer"
                            >
                              Check In
                            </button>
                          )}
                          
                          {a.status !== "cancelled" && a.status !== "completed" && (
                            <button
                              onClick={() => handleUpdateStatus(a.id, "cancelled")}
                              className="px-2.5 py-1 border border-brand-muted hover:border-red-600 hover:text-red-600 text-brand-secondary rounded font-semibold text-[10px] cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}

                          {a.status === "cancelled" && (
                            <button
                              onClick={() => handleUpdateStatus(a.id, "confirmed")}
                              className="px-2.5 py-1 border border-brand-muted hover:border-emerald-600 hover:text-emerald-600 text-brand-secondary rounded font-semibold text-[10px] cursor-pointer"
                            >
                              Re-book
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-brand-secondary py-8 text-center italic">No appointments booked for this day.</p>
        )}
      </div>

      {/* Manual Booking Modal Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-brand-primary/60 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-brand-ivory border border-brand-muted rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative animate-fade-up">
            <h3 className="font-display font-semibold text-brand-primary text-xl mb-4 border-b border-brand-muted pb-3">
              Add Manual Appointment
            </h3>

            {errorMessage && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-semibold">
                {errorMessage}
              </div>
            )}
            
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  value={newAppt.patientName}
                  onChange={(e) => setNewAppt({ ...newAppt, patientName: e.target.value })}
                  placeholder="e.g., Rebecca Hayes"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={newAppt.phone}
                    onChange={(e) => setNewAppt({ ...newAppt, phone: e.target.value })}
                    placeholder="(617) 555-0189"
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={newAppt.email}
                    onChange={(e) => setNewAppt({ ...newAppt, email: e.target.value })}
                    placeholder="rebecca@example.com"
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Select Doctor</label>
                <select
                  required
                  value={newAppt.dentistId}
                  onChange={(e) => setNewAppt({ ...newAppt, dentistId: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                >
                  {dentists.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Treatment Required</label>
                <select
                  required
                  value={newAppt.treatment}
                  onChange={(e) => setNewAppt({ ...newAppt, treatment: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                >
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
                    value={newAppt.date}
                    onChange={(e) => setNewAppt({ ...newAppt, date: e.target.value })}
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">Time Slot (24h)</label>
                  <input
                    type="text"
                    required
                    value={newAppt.time}
                    onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })}
                    placeholder="e.g., 09:30 or 14:00"
                    className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-brand-muted mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 border border-brand-muted text-brand-primary text-sm font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center cursor-pointer"
                >
                  Book Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
