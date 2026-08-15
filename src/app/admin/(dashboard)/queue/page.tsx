"use client";

import { useEffect, useState } from "react";
import { UserPlus, Play, Check, XSquare, Star, RefreshCw, Volume2, AlertCircle } from "lucide-react";

interface QueueEntry {
  id: string;
  queueNumber: string;
  patientName: string;
  phone: string;
  treatment: string;
  dentistId: string;
  type: 'online' | 'walk_in';
  status: 'waiting' | 'serving' | 'completed' | 'skipped' | 'no_show';
  priority: 'normal' | 'priority';
  arrivalTime: string;
}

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

export default function AdminQueue() {
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  const [dentists, setDentists] = useState<Dentist[]>([]);
  const [selectedDentist, setSelectedDentist] = useState<string>("1");
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState("");

  // Walk-in form state
  const [showWalkInModal, setShowWalkInModal] = useState(false);
  const [walkInForm, setWalkInForm] = useState({
    name: "",
    phone: "",
    dentistId: "1",
    treatment: TREATMENTS[0],
    priority: "normal",
  });

  const fetchQueue = async () => {
    try {
      const res = await fetch("/api/queue");
      if (res.ok) {
        const data = await res.json();
        setEntries(data.entries || []);
      }
      setLoading(false);
    } catch (e) {
      console.error("Error loading queue:", e);
    }
  };

  useEffect(() => {
    // Load dentists
    setDentists([
      { id: "1", name: "Dr. Michael Harris", specialty: "General & Surgery (A)", queuePrefix: "A" },
      { id: "2", name: "Dr. Emily Thompson", specialty: "Cosmetic & Veneers (B)", queuePrefix: "B" },
      { id: "3", name: "Dr. Andrew Chen", specialty: "Orthodontics & Kids (C)", queuePrefix: "C" },
    ]);
    fetchQueue();
    const interval = setInterval(fetchQueue, 2000); // short-polling every 2s
    return () => clearInterval(interval);
  }, []);

  const handleCallNext = async () => {
    setActionError("");
    try {
      const res = await fetch("/api/queue", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "call_next_global",
          dentistId: selectedDentist,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to call next patient");
      }
      fetchQueue();
    } catch (err: any) {
      setActionError(err.message);
      setTimeout(() => setActionError(""), 4000);
    }
  };

  const handleAction = async (id: string, actionType: string, extraArgs = {}) => {
    try {
      const res = await fetch("/api/queue", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          action: actionType,
          ...extraArgs,
        }),
      });
      if (res.ok) fetchQueue();
    } catch (e) {
      console.error(`Failed to execute action ${actionType}:`, e);
    }
  };

  const handleWalkInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    try {
      const res = await fetch("/api/queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(walkInForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to register walk-in");

      setShowWalkInModal(false);
      setWalkInForm({
        name: "",
        phone: "",
        dentistId: "1",
        treatment: TREATMENTS[0],
        priority: "normal",
      });
      fetchQueue();
    } catch (err: any) {
      setActionError(err.message);
    }
  };

  const activeDentistObj = dentists.find((d) => d.id === selectedDentist);

  // Group queue by selected dentist
  const dentistEntries = entries.filter((e) => e.dentistId === selectedDentist);
  const currentlyServing = dentistEntries.filter((e) => e.status === "serving");
  const waitingList = dentistEntries.filter((e) => e.status === "waiting");
  
  // Sort waiting list by priority first, then arrival time
  waitingList.sort((a, b) => {
    if (a.priority === "priority" && b.priority !== "priority") return -1;
    if (a.priority !== "priority" && b.priority === "priority") return 1;
    return new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime();
  });

  const completedList = dentistEntries.filter((e) => e.status === "completed" || e.status === "no_show");

  return (
    <div className="space-y-8 relative">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-3xl text-brand-primary leading-tight">
            Today's Waiting Queue
          </h2>
          <p className="text-sm text-brand-secondary mt-1">
            Manage live walk-ins and checked-in appointments.
          </p>
        </div>
        
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setShowWalkInModal(true)}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl shadow-sm cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Add Walk-In</span>
          </button>
        </div>
      </div>

      {actionError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-center space-x-2 animate-pulse">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Dentist Filter Selector Tab */}
      <div className="flex border-b border-brand-muted/40 pb-px">
        {dentists.map((d) => {
          const isActive = selectedDentist === d.id;
          const count = entries.filter((e) => e.dentistId === d.id && e.status === "waiting").length;
          return (
            <button
              key={d.id}
              onClick={() => setSelectedDentist(d.id)}
              className={`pb-4 px-6 text-sm font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
                isActive
                  ? "border-brand-accent text-brand-accent"
                  : "border-transparent text-brand-secondary hover:text-brand-primary"
              }`}
            >
              <span>{d.name}</span>
              {count > 0 && (
                <span className="ml-2 bg-brand-accent text-brand-ivory text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Operational Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Call Next & Active Panel */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Call Next Button Container */}
          <div className="bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 text-center shadow-sm">
            <span className="block text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-4">
              ACTIVE CONTROLLER ({activeDentistObj?.queuePrefix} QUEUE)
            </span>
            
            <button
              onClick={handleCallNext}
              disabled={waitingList.length === 0}
              className="w-full py-8 bg-brand-accent hover:bg-brand-accent-hover disabled:bg-brand-muted disabled:text-brand-secondary/55 text-brand-ivory font-display font-black text-xl rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center space-y-3 cursor-pointer group"
            >
              <Play className="w-10 h-10 stroke-[2.5] group-hover:scale-105 transition-transform" />
              <span>CALL NEXT PATIENT</span>
            </button>

            {waitingList.length > 0 ? (
              <p className="text-[11px] text-brand-secondary font-medium mt-4">
                Next up in line: <span className="font-bold text-brand-primary">{waitingList[0].queueNumber} ({waitingList[0].patientName})</span>
              </p>
            ) : (
              <p className="text-[11px] text-brand-secondary/60 mt-4 italic">
                All waiting patients have been called.
              </p>
            )}
          </div>

          {/* Currently serving list */}
          <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-6 shadow-sm">
            <h3 className="font-display font-semibold text-brand-primary text-base mb-4 border-b border-brand-muted pb-3">
              Currently in Treatment
            </h3>

            {currentlyServing.length > 0 ? (
              <div className="space-y-4">
                {currentlyServing.map((item) => (
                  <div key={item.id} className="p-4 bg-emerald-50/50 border border-emerald-200/60 rounded-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-extrabold text-brand-primary text-2xl">
                        {item.queueNumber}
                      </span>
                      <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase">
                        ACTIVE
                      </span>
                    </div>
                    <div className="text-xs space-y-1 text-brand-secondary">
                      <p><span className="font-bold text-brand-primary">Name:</span> {item.patientName}</p>
                      <p><span className="font-bold text-brand-primary">Treatment:</span> {item.treatment}</p>
                      <p><span className="font-bold text-brand-primary">Type:</span> {item.type === "online" ? "Appointment" : "Walk-In"}</p>
                    </div>
                    
                    {/* Active Controls */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-emerald-100">
                      <button
                        onClick={() => handleAction(item.id, "completed")}
                        className="py-2 bg-emerald-600 hover:bg-emerald-700 text-brand-ivory rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 cursor-pointer"
                        title="Mark Completed"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Complete</span>
                      </button>
                      <button
                        onClick={() => handleAction(item.id, "skip")}
                        className="py-2 bg-red-950/10 hover:bg-red-950/20 text-red-700 rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 cursor-pointer"
                        title="Mark No Show"
                      >
                        <XSquare className="w-3.5 h-3.5" />
                        <span>No Show</span>
                      </button>
                      <button
                        onClick={() => handleAction(item.id, "recall")}
                        className="py-2 bg-brand-gold/10 hover:bg-brand-gold/20 text-brand-gold rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 cursor-pointer"
                        title="Recall/Re-flash TV"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Recall</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-brand-secondary/60 italic py-4">No patients are in treatment rooms.</p>
            )}
          </div>
        </div>

        {/* Right Side: Waiting queue list */}
        <div className="lg:col-span-8 bg-brand-ivory border border-brand-muted rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-muted">
            <h3 className="font-display font-semibold text-brand-primary text-lg">
              Waiting List ({waitingList.length})
            </h3>
            <span className="text-[10px] font-bold text-brand-secondary uppercase">
              Priority items listed first
            </span>
          </div>

          {waitingList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-brand-muted text-brand-secondary font-bold uppercase tracking-wider">
                    <th className="pb-3">Code</th>
                    <th className="pb-3">Patient</th>
                    <th className="pb-3">Treatment</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3 text-center">Priority</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-muted/40">
                  {waitingList.map((w) => (
                    <tr key={w.id} className="text-brand-primary">
                      <td className="py-4 font-display font-extrabold text-base">{w.queueNumber}</td>
                      <td className="py-4">
                        <span className="font-semibold block">{w.patientName}</span>
                        <span className="text-[10px] text-brand-secondary">{w.phone}</span>
                      </td>
                      <td className="py-4 text-brand-secondary">{w.treatment}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          w.type === "online" ? "bg-blue-50 text-blue-700 border border-blue-100" : "bg-orange-50 text-orange-700 border border-orange-100"
                        }`}>
                          {w.type === "online" ? "Appt" : "Walk-in"}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <button
                          onClick={() => handleAction(w.id, "priority", { priority: w.priority === "priority" ? "normal" : "priority" })}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            w.priority === "priority"
                              ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                              : "bg-transparent border-brand-muted text-brand-secondary/40 hover:text-brand-gold"
                          }`}
                          title="Toggle Priority"
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      </td>
                      <td className="py-4 text-right">
                        <div className="inline-flex space-x-2">
                          <button
                            onClick={() => handleAction(w.id, "serving")}
                            className="px-2.5 py-1 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory rounded font-semibold text-[10px] cursor-pointer"
                          >
                            Call
                          </button>
                          <button
                            onClick={() => {
                              if (confirm("Are you sure you want to cancel this ticket?")) {
                                handleAction(w.id, "cancel");
                              }
                            }}
                            className="px-2.5 py-1 border border-brand-muted hover:border-red-600 hover:text-red-600 text-brand-secondary rounded font-semibold text-[10px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-12 text-center text-brand-secondary/60 italic">
              <RefreshCw className="w-8 h-8 mx-auto stroke-[1] mb-2 animate-spin text-brand-muted" />
              <p>Waiting list is empty.</p>
            </div>
          )}
        </div>
      </div>

      {/* WALK-IN REGISTRATION FORM PANEL (Modal Overlay) */}
      {showWalkInModal && (
        <div className="fixed inset-0 z-50 bg-brand-primary/60 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-brand-ivory border border-brand-muted rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative animate-fade-up">
            <h3 className="font-display font-semibold text-brand-primary text-xl mb-4 border-b border-brand-muted pb-3">
              Register Walk-In Patient
            </h3>
            
            <form onSubmit={handleWalkInSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Patient Name</label>
                <input
                  type="text"
                  required
                  value={walkInForm.name}
                  onChange={(e) => setWalkInForm({ ...walkInForm, name: e.target.value })}
                  placeholder="e.g., Rebecca Hayes"
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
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
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Assign Dentist</label>
                <select
                  required
                  value={walkInForm.dentistId}
                  onChange={(e) => setWalkInForm({ ...walkInForm, dentistId: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  {dentists.map((d) => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Treatment Required</label>
                <select
                  required
                  value={walkInForm.treatment}
                  onChange={(e) => setWalkInForm({ ...walkInForm, treatment: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  {TREATMENTS.map((t, idx) => (
                    <option key={idx} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Priority Tier</label>
                <select
                  value={walkInForm.priority}
                  onChange={(e) => setWalkInForm({ ...walkInForm, priority: e.target.value })}
                  className="w-full bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  <option value="normal">Normal Priority</option>
                  <option value="priority">High Priority (Emergency/Elderly/Child)</option>
                </select>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-brand-muted mt-6">
                <button
                  type="button"
                  onClick={() => setShowWalkInModal(false)}
                  className="flex-1 py-3 border border-brand-muted text-brand-primary text-sm font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-sm font-bold rounded-xl flex items-center justify-center cursor-pointer"
                >
                  Register Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
