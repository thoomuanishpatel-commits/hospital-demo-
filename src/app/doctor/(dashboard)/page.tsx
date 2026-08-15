"use client";

import { useEffect, useState } from "react";
import { Play, Check, XSquare, Star, ChevronRight, Stethoscope } from "lucide-react";

interface Session {
  userId: string;
  username: string;
  role: 'owner' | 'receptionist' | 'dentist';
  dentistId?: string;
}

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

export default function DoctorDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  const [dentists, setDentists] = useState<Dentist[]>([]);
  
  // Controls which dentist's queue is active (owners can switch, dentists are locked to theirs)
  const [activeDentistId, setActiveDentistId] = useState<string>("1");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const loadSessionAndData = async () => {
    try {
      const sRes = await fetch("/api/auth/session");
      const sData = await sRes.json();
      
      if (sData.session) {
        setSession(sData.session);
        // Lock dentist to their specific ID. If owner, default to "1" (Dr. Harris)
        if (sData.session.role === "dentist" && sData.session.dentistId) {
          setActiveDentistId(sData.session.dentistId);
        }
      }

      setDentists([
        { id: "1", name: "Dr. Michael Harris, DDS", specialty: "General Dentistry & Surgery", queuePrefix: "A" },
        { id: "2", name: "Dr. Emily Thompson, DDS", specialty: "Aesthetic & Cosmetic Specialist", queuePrefix: "B" },
        { id: "3", name: "Dr. Andrew Chen, DDS", specialty: "Orthodontist & Pediatric Lead", queuePrefix: "C" },
      ]);

      await fetchQueue();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchQueue = async () => {
    try {
      const res = await fetch("/api/queue");
      if (res.ok) {
        const data = await res.json();
        setEntries(data.entries || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadSessionAndData();
    const interval = setInterval(fetchQueue, 2000); // Poll every 2s
    return () => clearInterval(interval);
  }, []);

  const handleCallNext = async () => {
    setErrorMsg("");
    try {
      const res = await fetch("/api/queue", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "call_next_global",
          dentistId: activeDentistId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No waiting patients in your queue");
      }
      fetchQueue();
    } catch (err: any) {
      setErrorMsg(err.message);
      setTimeout(() => setErrorMsg(""), 3000);
    }
  };

  const handleAction = async (id: string, actionType: string) => {
    try {
      const res = await fetch("/api/queue", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: actionType }),
      });
      if (res.ok) fetchQueue();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 font-sans">
        <div className="w-10 h-10 border-4 border-brand-accent border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-semibold text-brand-secondary">Verifying secure credentials...</p>
      </div>
    );
  }

  const dentistObj = dentists.find((d) => d.id === activeDentistId) || dentists[0];
  const dentistEntries = entries.filter((e) => e.dentistId === activeDentistId);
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
    <div className="space-y-8 font-sans">
      
      {/* Doctor Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-muted/40 pb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-brand-accent/5 text-brand-accent flex items-center justify-center shrink-0">
            <Stethoscope className="w-6 h-6 stroke-[1.5]" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-brand-primary leading-tight">
              {dentistObj?.name}
            </h2>
            <p className="text-xs text-brand-gold font-bold uppercase tracking-widest mt-0.5">
              {dentistObj?.specialty} (Queue prefix {dentistObj?.queuePrefix})
            </p>
          </div>
        </div>

        {/* Owner override dropdown */}
        {session?.role === "owner" && (
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-xs text-brand-secondary font-bold">Admin Doctor Select:</span>
            <select
              value={activeDentistId}
              onChange={(e) => setActiveDentistId(e.target.value)}
              className="bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-primary focus:outline-none"
            >
              {dentists.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-center space-x-2 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Controller Side */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Call Next Button Card */}
          <div className="bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 text-center shadow-sm">
            <span className="block text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-4">
              ROOM SIGNAL ({dentistObj?.queuePrefix} TERMINAL)
            </span>
            
            <button
              onClick={handleCallNext}
              disabled={waitingList.length === 0}
              className="w-full py-10 bg-brand-accent hover:bg-brand-accent-hover disabled:bg-brand-muted disabled:text-brand-secondary/55 text-brand-ivory font-display font-black text-xl rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center space-y-3 cursor-pointer group"
            >
              <Play className="w-10 h-10 stroke-[2.5] group-hover:scale-105 transition-transform" />
              <span>CALL NEXT PATIENT</span>
            </button>

            {waitingList.length > 0 ? (
              <p className="text-[11px] text-brand-secondary font-medium mt-4">
                Next patient waiting: <span className="font-bold text-brand-primary">{waitingList[0].queueNumber} ({waitingList[0].patientName})</span>
              </p>
            ) : (
              <p className="text-[11px] text-brand-secondary/60 mt-4 italic">
                All assigned waiting tickets have been cleared.
              </p>
            )}
          </div>

          {/* Currently serving details */}
          <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-6 shadow-sm">
            <h3 className="font-display font-semibold text-brand-primary text-base mb-4 border-b border-brand-muted pb-3">
              Currently inside Room
            </h3>

            {currentlyServing.length > 0 ? (
              <div className="space-y-4">
                {currentlyServing.map((item) => (
                  <div key={item.id} className="p-5 bg-emerald-50/50 border border-emerald-200/60 rounded-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-extrabold text-brand-primary text-3xl">
                        {item.queueNumber}
                      </span>
                      <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase">
                        IN TREATMENT
                      </span>
                    </div>
                    
                    <div className="text-xs space-y-1.5 text-brand-secondary border-t border-brand-muted/30 pt-3">
                      <p><span className="font-semibold text-brand-primary">Patient Name:</span> {item.patientName}</p>
                      <p><span className="font-semibold text-brand-primary">Treatment:</span> {item.treatment}</p>
                      <p><span className="font-semibold text-brand-primary">Type:</span> {item.type === "online" ? "Appointment Reservation" : "Lobby Walk-in"}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-emerald-100">
                      <button
                        onClick={() => handleAction(item.id, "completed")}
                        className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-brand-ivory rounded-lg text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>Completed</span>
                      </button>
                      <button
                        onClick={() => handleAction(item.id, "skip")}
                        className="py-2.5 bg-red-950/10 hover:bg-red-950/20 text-red-700 rounded-lg text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <XSquare className="w-4 h-4" />
                        <span>No Show</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-brand-secondary/60 italic py-6 text-center border border-dashed border-brand-muted/60 rounded-xl">
                Ready for next patient.
              </p>
            )}
          </div>
        </div>

        {/* Right Patients list */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Waiting List */}
          <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display font-semibold text-brand-primary text-lg border-b border-brand-muted pb-3 mb-4 flex items-center justify-between">
              <span>My Waiting Queue ({waitingList.length})</span>
              <span className="text-[10px] text-brand-secondary/70 uppercase">Priority list order</span>
            </h3>

            {waitingList.length > 0 ? (
              <div className="space-y-3">
                {waitingList.map((w, index) => (
                  <div
                    key={w.id}
                    className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                      w.priority === "priority"
                        ? "bg-brand-gold/5 border-brand-gold"
                        : "bg-brand-ivory border-brand-muted/60"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className="font-display font-extrabold text-brand-primary text-xl">
                        {w.queueNumber}
                      </span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-brand-primary">{w.patientName}</span>
                          {w.priority === "priority" && (
                            <span className="inline-flex items-center text-[8px] font-bold text-brand-gold uppercase tracking-wider bg-brand-gold/10 px-1.5 py-0.5 rounded">
                              <Star className="w-2.5 h-2.5 mr-0.5 fill-current" />
                              Priority
                            </span>
                          )}
                        </div>
                        <span className="block text-[10px] text-brand-secondary mt-0.5">{w.treatment}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAction(w.id, "serving")}
                      className="px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory rounded-lg text-xs font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Call Room</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-brand-secondary/60 italic py-8 text-center">No waiting patients assigned to your queue prefix.</p>
            )}
          </div>

          {/* Completed List (Summary) */}
          <div className="bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 shadow-sm">
            <h3 className="font-display font-semibold text-brand-primary text-sm border-b border-brand-muted/30 pb-2 mb-3">
              Doctor's Completed Shift Today ({completedList.length})
            </h3>
            
            {completedList.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {completedList.map((c) => (
                  <div
                    key={c.id}
                    className="p-2.5 bg-brand-ivory border border-brand-muted/65 rounded-lg text-[10px] text-brand-secondary"
                  >
                    <span className="block font-bold text-brand-primary leading-none mb-1">{c.queueNumber}</span>
                    <span className="block truncate">{c.patientName}</span>
                    <span className={`block mt-1 font-bold text-[8px] uppercase ${
                      c.status === "completed" ? "text-emerald-700" : "text-red-700"
                    }`}>
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-brand-secondary/50 italic py-2">No operations completed yet on this shift.</p>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
