"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Clock, Users, Volume2, WifiOff, ArrowLeft } from "lucide-react";

interface QueueStatusResponse {
  queueEntry: {
    id: string;
    queueNumber: string;
    patientName: string;
    phone: string;
    treatment: string;
    dentistId: string;
    status: 'waiting' | 'serving' | 'completed' | 'skipped' | 'no_show';
    arrivalTime: string;
    calledTime?: string;
  };
  currentlyServing: string;
  peopleAhead: number;
  estimatedWait: number;
  settings: {
    isClosed: boolean;
  };
}

export default function QueueTracker() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [data, setData] = useState<QueueStatusResponse | null>(null);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hasPlayedChime, setHasPlayedChime] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play browser synthesizer sound chime
  const playChime = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      
      // Triple notification chime (C5 -> E5 -> G5)
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        
        gainNode.gain.setValueAtTime(0.15, start);
        gainNode.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.05);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(start);
        osc.stop(start + duration);
      };

      const now = ctx.currentTime;
      playTone(523.25, now, 0.3); // C5
      playTone(659.25, now + 0.15, 0.3); // E5
      playTone(783.99, now + 0.3, 0.5); // G5
    } catch (e) {
      console.warn("Audio Context failed to play chime:", e);
    }
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const fetchStatus = async () => {
      try {
        const res = await fetch(`/api/queue/status?id=${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            router.push("/queue");
            return;
          }
          throw new Error("API error");
        }
        const responseData = (await res.json()) as QueueStatusResponse;
        setData(responseData);
        setOffline(false);
        setLoading(false);

        // Check if patient status became 'serving' and chime hasn't been played
        if (responseData.queueEntry.status === "serving" && !hasPlayedChime) {
          playChime();
          setHasPlayedChime(true);
        } else if (responseData.queueEntry.status !== "serving") {
          setHasPlayedChime(false); // Reset if they are reset to waiting or other states
        }
      } catch (err) {
        setOffline(true);
        setLoading(false);
      }
    };

    fetchStatus();
    intervalId = setInterval(fetchStatus, 1500); // Polling every 1.5 seconds for instant updates

    return () => clearInterval(intervalId);
  }, [id, hasPlayedChime]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-ivory flex flex-col items-center justify-center font-sans p-6">
        <div className="w-10 h-10 border-4 border-brand-accent border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-semibold text-brand-secondary">Retrieving your live ticket...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-brand-ivory flex flex-col items-center justify-center font-sans p-6 text-center">
        <p className="text-red-600 font-bold mb-4">Ticket not found</p>
        <Link href="/queue" className="px-6 py-2 bg-brand-accent text-brand-ivory rounded-full text-sm">
          Go Back
        </Link>
      </div>
    );
  }

  const { queueEntry, currentlyServing, peopleAhead, estimatedWait } = data;

  // Determine active step index
  let stepIndex = 0; // 0 = Joined, 1 = Waiting, 2 = Called/Serving, 3 = Completed
  if (queueEntry.status === "waiting") {
    stepIndex = peopleAhead === 0 ? 1 : 1; // Waiting
  } else if (queueEntry.status === "serving") {
    stepIndex = 2; // Serving/Called
  } else if (queueEntry.status === "completed") {
    stepIndex = 3; // Completed
  } else if (queueEntry.status === "no_show" || queueEntry.status === "skipped") {
    stepIndex = -1; // Aborted
  }

  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col justify-between py-12 px-6 sm:px-8 font-sans">
      
      {/* Top Header */}
      <div className="w-full max-w-md mx-auto flex items-center justify-between border-b border-brand-muted/40 pb-4 mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-xs">
            A
          </div>
          <span className="font-sans font-bold text-xs tracking-wider text-brand-primary">
            AURORA DENTAL
          </span>
        </div>
        
        {offline ? (
          <div className="flex items-center space-x-1.5 text-red-600 text-xs font-bold bg-red-50 px-2.5 py-1 rounded-full border border-red-100 animate-pulse">
            <WifiOff className="w-3.5 h-3.5" />
            <span>Connecting...</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1.5 text-emerald-700 text-xs font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Live Sync</span>
          </div>
        )}
      </div>

      {/* Main Ticket Card */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto">
        <div className="bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-8 shadow-sm w-full relative overflow-hidden">
          
          {/* Accent decoration */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-brand-accent" />

          {/* Ticket Header */}
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">
              YOUR PATIENT TICKET
            </span>
            <h2 className="text-xs text-brand-secondary font-semibold mt-1">
              {queueEntry.patientName} — {queueEntry.treatment}
            </h2>
          </div>

          {/* Large Queue Number Panel */}
          <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-8 text-center shadow-inner mb-8">
            <span className="block text-[10px] font-bold text-brand-secondary/60 tracking-wider uppercase">
              TICKET ID
            </span>
            <span className="font-display font-bold text-brand-primary text-6xl tracking-tight block my-2">
              {queueEntry.queueNumber}
            </span>
            
            {/* Live status label */}
            {queueEntry.status === "waiting" && (
              <span className="inline-block bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold px-3 py-1 rounded-full">
                {peopleAhead === 0 ? "You are Next in Line" : "Waiting in Line"}
              </span>
            )}
            {queueEntry.status === "serving" && (
              <div className="space-y-2">
                <span className="inline-block bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold px-3.5 py-1 rounded-full animate-bounce">
                  ✨ It's Your Turn!
                </span>
                <p className="text-xs text-brand-primary font-semibold">
                  Please proceed to the dental treatment room.
                </p>
                <button
                  onClick={playChime}
                  className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-brand-accent hover:underline pt-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Play audio alert</span>
                </button>
              </div>
            )}
            {queueEntry.status === "completed" && (
              <span className="inline-block bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold px-3 py-1 rounded-full">
                Treatment Completed
              </span>
            )}
            {queueEntry.status === "no_show" && (
              <span className="inline-block bg-red-50 border border-red-200 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                Missed Call / No Show
              </span>
            )}
          </div>

          {/* Stats Bar */}
          {stepIndex >= 0 && stepIndex <= 1 && (
            <div className="grid grid-cols-3 gap-2 border-b border-brand-muted/40 pb-6 mb-8 text-center">
              <div>
                <span className="block text-[9px] font-bold text-brand-gold tracking-wider uppercase">SERVING</span>
                <span className="font-display font-semibold text-brand-primary text-lg">{currentlyServing}</span>
              </div>
              <div className="border-x border-brand-muted/40">
                <span className="block text-[9px] font-bold text-brand-gold tracking-wider uppercase">AHEAD</span>
                <span className="font-display font-semibold text-brand-primary text-lg flex items-center justify-center space-x-1">
                  <Users className="w-4 h-4 text-brand-accent stroke-[1.5]" />
                  <span>{peopleAhead}</span>
                </span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-brand-gold tracking-wider uppercase">EST. WAIT</span>
                <span className="font-display font-semibold text-brand-primary text-lg flex items-center justify-center space-x-1">
                  <Clock className="w-4 h-4 text-brand-accent stroke-[1.5]" />
                  <span>{estimatedWait}m</span>
                </span>
              </div>
            </div>
          )}

          {/* Progress Timeline */}
          {stepIndex >= 0 && (
            <div className="px-2">
              <span className="block text-[9px] font-bold text-brand-secondary/60 tracking-widest uppercase mb-4 text-center">
                LIVE PROGRESS
              </span>
              
              <div className="relative flex items-center justify-between">
                {/* Horizontal line */}
                <div className="absolute top-[9px] left-[5%] right-[5%] h-1 bg-brand-muted/50 z-0" />
                <div
                  className="absolute top-[9px] left-[5%] h-1 bg-brand-accent z-0 transition-all duration-500"
                  style={{
                    width: `${stepIndex === 0 ? 0 : stepIndex === 1 ? 33 : stepIndex === 2 ? 66 : 90}%`
                  }}
                />

                {/* Step 1: Joined */}
                <div className="flex flex-col items-center z-10 relative">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                    stepIndex >= 0 ? "bg-brand-accent border-brand-accent text-brand-ivory" : "bg-brand-ivory border-brand-muted text-brand-secondary"
                  }`}>
                    1
                  </div>
                  <span className="text-[10px] font-sans font-bold text-brand-primary mt-1.5">Joined</span>
                </div>

                {/* Step 2: Waiting */}
                <div className="flex flex-col items-center z-10 relative">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                    stepIndex >= 1 ? "bg-brand-accent border-brand-accent text-brand-ivory" : "bg-brand-ivory border-brand-muted text-brand-secondary"
                  }`}>
                    2
                  </div>
                  <span className="text-[10px] font-sans font-bold text-brand-primary mt-1.5">Waiting</span>
                </div>

                {/* Step 3: Serving */}
                <div className="flex flex-col items-center z-10 relative">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                    stepIndex >= 2 ? "bg-brand-accent border-brand-accent text-brand-ivory" : "bg-brand-ivory border-brand-muted text-brand-secondary"
                  }`}>
                    3
                  </div>
                  <span className="text-[10px] font-sans font-bold text-brand-primary mt-1.5">Called</span>
                </div>

                {/* Step 4: Done */}
                <div className="flex flex-col items-center z-10 relative">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                    stepIndex >= 3 ? "bg-brand-accent border-brand-accent text-brand-ivory" : "bg-brand-ivory border-brand-muted text-brand-secondary"
                  }`}>
                    4
                  </div>
                  <span className="text-[10px] font-sans font-bold text-brand-primary mt-1.5">Done</span>
                </div>
              </div>
            </div>
          )}

          {/* Aborted state */}
          {stepIndex === -1 && (
            <div className="text-center p-4 bg-red-50 border border-red-100 rounded-xl text-red-800 text-sm">
              <p className="font-bold">Missed call notification.</p>
              <p className="text-xs mt-1 text-red-700/80">Please check in with the reception desk to reconnect or register again.</p>
            </div>
          )}

          {/* Caption */}
          {stepIndex >= 0 && stepIndex <= 1 && (
            <p className="text-center font-sans text-xs text-brand-secondary italic mt-8 leading-tight">
              ⚡ Keep this browser page open. It updates automatically in real-time.
            </p>
          )}

        </div>
      </div>

      {/* Back Button */}
      <div className="mt-8 text-center max-w-md mx-auto w-full">
        <Link
          href="/queue"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-accent hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Concierge Menu</span>
        </Link>
      </div>

    </div>
  );
}
