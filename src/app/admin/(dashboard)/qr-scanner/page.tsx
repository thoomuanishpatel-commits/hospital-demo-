"use client";

import { useEffect, useState, useRef } from "react";
import { Scan, UserCheck, Calendar, Phone, AlertCircle, RefreshCw } from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  treatment: string;
  dentistId: string;
  date: string;
  time: string;
  status: string;
  qrToken: string;
}

export default function AdminQRScanner() {
  const [scannedToken, setScannedToken] = useState("");
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const scannerRef = useRef<any>(null);

  // Initialize html5-qrcode scanner
  const startScanner = async () => {
    setError("");
    setAppointment(null);
    setSuccessMessage("");
    setIsScanning(true);

    try {
      const { Html5QrcodeScanner } = await import("html5-qrcode");
      
      // Delay to ensure the reader div is mounted
      setTimeout(() => {
        const scanner = new Html5QrcodeScanner(
          "reader",
          {
            fps: 10,
            qrbox: { width: 220, height: 220 },
            aspectRatio: 1.0,
          },
          false
        );

        scanner.render(
          (decodedText) => {
            // Success callback
            // QR data might be the full URL, e.g. "http://localhost:3001/queue?token=abcdefg"
            // or just the token itself.
            let token = decodedText;
            try {
              const url = new URL(decodedText);
              const paramToken = url.searchParams.get("token") || url.searchParams.get("qrToken");
              if (paramToken) token = paramToken;
            } catch (e) {
              // Not a URL, use raw text
            }
            
            setScannedToken(token);
            scanner.clear();
            setIsScanning(false);
            fetchAppointment(token);
          },
          (err) => {
            // Failure callback (silent)
          }
        );

        scannerRef.current = scanner;
      }, 300);
    } catch (e) {
      setError("Failed to initialize camera scanner.");
      setIsScanning(false);
    }
  };

  const stopScanner = () => {
    if (scannerRef.current) {
      try {
        scannerRef.current.clear();
      } catch (e) {
        // ignore
      }
      scannerRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      // Clean up scanner on unmount
      if (scannerRef.current) {
        try {
          scannerRef.current.clear();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  const fetchAppointment = async (tokenToUse: string) => {
    setLoading(true);
    setError("");
    setAppointment(null);
    setSuccessMessage("");
    try {
      // Fetch appointment details by checking check-in payload with qrToken
      const res = await fetch("/api/appointments/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrToken: tokenToUse }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "No matching appointment found.");
      }

      // If they are checked in already, display the details and show warning
      if (data.checkedInAlready) {
        setError(`Patient is checked in already. Queue ticket: ${data.queueEntry.queueNumber}`);
      }

      // Retrieve full appointment lists to display patient specs
      const apptRes = await fetch(`/api/appointments?date=${new Date().toISOString().split("T")[0]}&admin=true`);
      const appts = (await apptRes.json()) as Appointment[];
      const targetId = data.queueEntry ? data.queueEntry.appointmentId : data.appointment?.id;
      const apptDetails = appts.find((a) => a.id === targetId || a.qrToken === tokenToUse);
      
      if (apptDetails) {
        setAppointment(apptDetails);
      } else {
        // Fallback mockup details from check-in data
        setAppointment({
          id: data.queueEntry?.appointmentId || "1",
          patientName: data.queueEntry?.patientName || "A. Patient",
          phone: data.queueEntry?.phone || "",
          email: "",
          treatment: data.queueEntry?.treatment || "Dentistry",
          dentistId: data.queueEntry?.dentistId || "1",
          date: new Date().toISOString().split("T")[0],
          time: "Today",
          status: "confirmed",
          qrToken: tokenToUse,
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const executeCheckIn = async () => {
    if (!appointment) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/appointments/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointmentId: appointment.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Check-in failed");

      setSuccessMessage(`Check-in successful! Ticket: ${data.queueEntry.queueNumber}`);
      setAppointment(null);
      setScannedToken("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display font-semibold text-3xl text-brand-primary leading-tight">
          Appointment Check-In Scanner
        </h2>
        <p className="text-sm text-brand-secondary mt-1">
          Scan a patient's appointment QR code using your webcam or enter their token manually.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Camera Scanner View */}
        <div className="lg:col-span-5 bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 flex flex-col items-center justify-between shadow-sm">
          
          <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-4">
            CAMERA SCANNER
          </span>

          {/* Reader Div */}
          <div className="w-full aspect-square max-w-[280px] bg-brand-primary border border-brand-muted rounded-2xl overflow-hidden flex flex-col items-center justify-center p-2 mb-6 relative">
            
            {isScanning ? (
              <div id="reader" className="w-full h-full bg-white rounded-xl overflow-hidden" />
            ) : (
              <div className="text-center p-6 text-brand-ivory/60 space-y-4">
                <Scan className="w-12 h-12 mx-auto stroke-[1.25] text-brand-gold animate-pulse" />
                <p className="text-xs">Camera is offline</p>
              </div>
            )}
            
            {/* Corner targets */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-brand-gold/60" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-brand-gold/60" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-brand-gold/60" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-brand-gold/60" />
          </div>

          {/* Controls */}
          {isScanning ? (
            <button
              onClick={stopScanner}
              className="px-6 py-2.5 bg-red-950/20 hover:bg-red-950/40 text-red-500 border border-red-500/20 text-xs font-bold rounded-xl cursor-pointer"
            >
              Stop Scanner
            </button>
          ) : (
            <button
              onClick={startScanner}
              className="px-6 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-ivory text-xs font-bold rounded-xl shadow-sm cursor-pointer"
            >
              Start Web Camera
            </button>
          )}

          {/* Manual Input Fallback */}
          <div className="w-full border-t border-brand-muted/40 pt-6 mt-6">
            <span className="block text-[10px] font-bold text-brand-secondary/60 tracking-wider uppercase mb-2">
              OR ENTER TOKEN MANUALLY
            </span>
            <div className="flex space-x-2">
              <input
                type="text"
                value={scannedToken}
                onChange={(e) => setScannedToken(e.target.value)}
                placeholder="Paste QR Token..."
                className="flex-1 bg-brand-ivory border border-brand-muted focus:border-brand-accent rounded-xl px-4 py-2 text-xs focus:outline-none"
              />
              <button
                onClick={() => fetchAppointment(scannedToken)}
                className="px-4 py-2 bg-brand-primary text-brand-ivory rounded-xl text-xs font-bold cursor-pointer"
              >
                Query
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Scanned Result Card */}
        <div className="lg:col-span-7 bg-brand-ivory border border-brand-zinc rounded-3xl p-6 sm:p-8 shadow-sm h-full flex flex-col justify-between">
          <div>
            <h3 className="font-display font-semibold text-brand-primary text-lg mb-4 border-b border-brand-muted pb-3">
              Scan Results & Check-In Action
            </h3>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-center space-x-2">
                <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-semibold">
                {successMessage}
              </div>
            )}

            {loading && (
              <div className="py-12 text-center text-brand-secondary/50">
                <RefreshCw className="w-8 h-8 mx-auto stroke-[1] mb-2 animate-spin text-brand-muted" />
                <p className="text-xs">Querying database...</p>
              </div>
            )}

            {!loading && appointment && (
              <div className="bg-brand-cream/30 border border-brand-muted rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="block text-[10px] font-bold text-brand-gold tracking-wider uppercase mb-1">
                      PATIENT
                    </span>
                    <h4 className="font-display font-bold text-brand-primary text-xl leading-none">
                      {appointment.patientName}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded font-bold text-[9px] uppercase">
                    {appointment.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-brand-secondary pt-2">
                  <p className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-brand-accent" />
                    <span>{appointment.phone}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-brand-accent" />
                    <span>{appointment.date} @ {appointment.time}</span>
                  </p>
                </div>

                <div className="border-t border-brand-muted/40 pt-4 mt-4 text-xs space-y-1">
                  <p><span className="font-bold text-brand-primary">Assigned Doctor:</span> {appointment.dentistId === "1" ? "Dr. Michael Harris" : appointment.dentistId === "2" ? "Dr. Emily Thompson" : "Dr. Andrew Chen"}</p>
                  <p><span className="font-bold text-brand-primary">Procedure:</span> {appointment.treatment}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-brand-muted/40">
                  <button
                    onClick={executeCheckIn}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-brand-ivory rounded-xl text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                  >
                    <UserCheck className="w-4.5 h-4.5" />
                    <span>Confirm Check-In & Issue Ticket</span>
                  </button>
                </div>
              </div>
            )}

            {!loading && !appointment && !error && !successMessage && (
              <div className="py-12 text-center text-brand-secondary/40 italic">
                <Scan className="w-10 h-10 mx-auto stroke-[1] mb-2 text-brand-muted" />
                <p className="text-xs">No active scan tickets. Please scan a QR badge.</p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
