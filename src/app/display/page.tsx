"use client";

import { useEffect, useState, useRef } from "react";
import { Volume2, MonitorPlay, WifiOff } from "lucide-react";

interface QueueEntry {
  id: string;
  queueNumber: string;
  dentistId: string;
  status: 'waiting' | 'serving' | 'completed' | 'skipped' | 'no_show';
  arrivalTime: string;
  calledTime?: string;
}

export default function TVDisplay() {
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  const [offline, setOffline] = useState(false);
  const [currentServing, setCurrentServing] = useState<QueueEntry[]>([]);
  const [upNext, setUpNext] = useState<QueueEntry[]>([]);
  const [audioAllowed, setAudioAllowed] = useState(false);
  
  const lastCalledTimesRef = useRef<Record<string, string>>({});
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play chimes
  const playCallChime = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const now = ctx.currentTime;
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        
        gainNode.gain.setValueAtTime(0.2, start);
        gainNode.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.05);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(start);
        osc.stop(start + duration);
      };

      // Hospital call-out sound (G4 -> C5)
      playTone(392.00, now, 0.4); // G4
      playTone(523.25, now + 0.25, 0.6); // C5
    } catch (e) {
      console.warn("Audio Context failed:", e);
    }
  };

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const res = await fetch("/api/queue");
        if (!res.ok) throw new Error("Fetch failed");
        const data = await res.json();
        
        const queueEntries = (data.entries || []) as QueueEntry[];
        setEntries(queueEntries);
        setOffline(false);

        // Filter serving and waiting today
        const serving = queueEntries.filter((e) => e.status === "serving");
        
        const waiting = queueEntries.filter((e) => e.status === "waiting");
        waiting.sort((a, b) => new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime());

        setCurrentServing(serving);
        setUpNext(waiting.slice(0, 4));

        // Check if any serving patient has been called recently (check calledTime changes)
        let playAudio = false;
        serving.forEach((e) => {
          if (e.calledTime) {
            const lastTime = lastCalledTimesRef.current[e.id];
            if (!lastTime || lastTime !== e.calledTime) {
              playAudio = true;
              lastCalledTimesRef.current[e.id] = e.calledTime;
            }
          }
        });

        if (playAudio && audioAllowed) {
          playCallChime();
        }
      } catch (err) {
        setOffline(true);
      }
    };

    fetchQueue();
    const interval = setInterval(fetchQueue, 1500); // Poll every 1.5 seconds

    return () => clearInterval(interval);
  }, [audioAllowed]);

  const enableAudio = () => {
    setAudioAllowed(true);
    // Play test tone
    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      playCallChime();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary text-brand-ivory font-sans flex flex-col justify-between p-8 sm:p-12 relative overflow-hidden select-none">
      
      {/* Background Graphic Radar Lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `
          radial-gradient(circle, #FAF9F6 1px, transparent 1px),
          linear-gradient(to right, rgba(250,249,246,0.1) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(250,249,246,0.1) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px, 80px 80px, 80px 80px",
        backgroundPosition: "center"
      }} />

      {/* Header Row */}
      <div className="relative z-10 flex items-center justify-between border-b border-brand-muted/15 pb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-lg">
            A
          </div>
          <div>
            <h1 className="font-sans font-black tracking-widest text-lg sm:text-xl leading-none">
              AURORA DENTAL
            </h1>
            <span className="text-[10px] font-sans font-bold text-brand-gold tracking-widest uppercase mt-1 block">
              Waiting Room Display
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Audio Chime Notification Toggle Banner */}
          {!audioAllowed ? (
            <button
              onClick={enableAudio}
              className="inline-flex items-center space-x-2 bg-brand-gold text-brand-primary text-xs font-bold px-4 py-2 rounded-full shadow-sm animate-pulse cursor-pointer"
            >
              <MonitorPlay className="w-4 h-4" />
              <span>Enable Audio Alerts</span>
            </button>
          ) : (
            <div className="inline-flex items-center space-x-1.5 text-brand-gold text-xs font-bold bg-brand-ivory/5 border border-brand-ivory/10 px-3 py-1.5 rounded-full">
              <Volume2 className="w-4 h-4" />
              <span>Audio Active</span>
            </div>
          )}

          {offline ? (
            <div className="flex items-center space-x-1.5 text-red-400 text-xs font-bold bg-red-950/20 px-3 py-1.5 rounded-full border border-red-500/20">
              <WifiOff className="w-4 h-4" />
              <span>Offline</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5 text-emerald-400 text-xs font-bold bg-emerald-950/20 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Connected</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Large Visual Layout */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-stretch">
        
        {/* Left Side: NOW SERVING */}
        <div className="lg:col-span-8 bg-brand-secondary/40 border border-brand-muted/10 rounded-3xl p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          
          <div className="absolute -right-32 -top-32 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <span className="text-xs font-bold text-brand-gold tracking-widest uppercase block mb-6">
              📌 NOW SERVING
            </span>

            {currentServing.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {currentServing.map((s) => (
                  <div key={s.id} className="flex flex-col space-y-2 animate-fade-in">
                    <span className="font-display font-black text-brand-ivory text-8xl sm:text-9xl tracking-tighter leading-none">
                      {s.queueNumber}
                    </span>
                    <div className="h-[2px] w-20 bg-brand-gold/70 my-2" />
                    <span className="font-sans text-brand-gold font-bold text-sm tracking-wider uppercase">
                      Proceed to Room {s.queueNumber.startsWith("A") ? "1" : s.queueNumber.startsWith("B") ? "2" : "3"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12">
                <span className="font-display font-bold text-brand-ivory/30 text-5xl leading-tight block">
                  All Patients Served
                </span>
                <span className="text-xs text-brand-ivory/50 mt-2 block">
                  New walk-ins can scan reception QR codes to join queue.
                </span>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-brand-muted/15 pt-6 text-brand-ivory/50 text-xs sm:text-sm">
            Please watch this screen for updates and listen for the audio call signal.
          </div>
        </div>

        {/* Right Side: UP NEXT queue list */}
        <div className="lg:col-span-4 bg-brand-secondary/20 border border-brand-muted/10 rounded-3xl p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-brand-gold tracking-widest uppercase block mb-6">
              📋 UP NEXT
            </span>

            {upNext.length > 0 ? (
              <div className="space-y-4">
                {upNext.map((u, index) => (
                  <div
                    key={u.id}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                      index === 0
                        ? "bg-brand-accent/20 border-brand-accent/40 text-brand-ivory"
                        : "bg-brand-ivory/5 border-brand-ivory/10 text-brand-ivory/80"
                    }`}
                  >
                    <span className="font-display font-bold text-2xl tracking-tight">
                      {u.queueNumber}
                    </span>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider bg-brand-primary/40 px-2.5 py-1 rounded-md text-brand-gold">
                      {index === 0 ? "Prepare" : `Pos #${index + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-brand-ivory/30">
                <p className="text-sm font-semibold">Queue is Empty</p>
                <p className="text-xs mt-1">No pending waiting tickets.</p>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-brand-muted/15 pt-4 text-center">
            <span className="font-sans text-[10px] text-brand-gold font-bold tracking-wider uppercase block">
              ESTIMATED AVERAGE SERVICE TIME
            </span>
            <span className="font-display text-xl font-medium block mt-1">
              20 Minutes / Patient
            </span>
          </div>
        </div>

      </div>

      {/* Footer Info Row */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between border-t border-brand-muted/15 pt-6 text-[10px] sm:text-xs text-brand-ivory/40">
        <div>
          Aurora Dental Studio Back Bay — Geneva Clinic System
        </div>
        <div className="mt-2 sm:mt-0 font-mono">
          SYSTEM CLOCK: {new Date().toLocaleDateString()}
        </div>
      </div>

    </div>
  );
}
