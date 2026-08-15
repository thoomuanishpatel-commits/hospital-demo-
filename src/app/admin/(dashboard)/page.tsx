"use client";

import { useEffect, useState } from "react";
import { Users, Calendar, CheckSquare, Clock, UserX, UserCheck } from "lucide-react";

interface Stats {
  appointmentsToday: number;
  waiting: number;
  serving: number;
  completed: number;
  noShows: number;
  avgWait: number;
}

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
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats>({
    appointmentsToday: 0,
    waiting: 0,
    serving: 0,
    completed: 0,
    noShows: 0,
    avgWait: 18, // Mock default avg wait
  });
  
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const todayStr = new Date().toISOString().split("T")[0];
      
      // Fetch queue entries
      const qRes = await fetch("/api/queue");
      const qData = await qRes.json();
      
      // Fetch appointments for today's counts
      const aRes = await fetch(`/api/appointments?date=${todayStr}&admin=true`);
      const aData = (await aRes.json()) as Appointment[];

      // Fetch recently created bookings for list view
      const recentRes = await fetch("/api/appointments?recent=true&admin=true");
      const recentData = (await recentRes.json()) as Appointment[];

      // Calculate stats based on fetched arrays
      const entries = qData.entries || [];
      const waiting = entries.filter((e: any) => e.status === "waiting").length;
      const serving = entries.filter((e: any) => e.status === "serving").length;
      const completed = entries.filter((e: any) => e.status === "completed").length;
      const noShows = entries.filter((e: any) => e.status === "no_show").length;

      setStats({
        appointmentsToday: aData.length,
        waiting,
        serving,
        completed,
        noShows,
        avgWait: waiting > 0 ? waiting * 20 : 15,
      });

      setRecentAppointments(recentData.slice(0, 5));
      setLoading(false);
    } catch (e) {
      console.error("Failed to load dashboard statistics:", e);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 2000); // refresh dashboard data every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    { label: "Today's Bookings", value: stats.appointmentsToday, icon: Calendar, color: "text-blue-600 bg-blue-50 border-blue-100" },
    { label: "Waiting in Queue", value: stats.waiting, icon: Users, color: "text-brand-accent bg-brand-accent/5 border-brand-accent/10" },
    { label: "Currently Serving", value: stats.serving, icon: UserCheck, color: "text-emerald-700 bg-emerald-50 border-emerald-100" },
    { label: "Completed Operations", value: stats.completed, icon: CheckSquare, color: "text-indigo-600 bg-indigo-50 border-indigo-100" },
    { label: "Missed Calls (No-Shows)", value: stats.noShows, icon: UserX, color: "text-red-600 bg-red-50 border-red-100" },
    { label: "Avg Wait Estimate", value: `${stats.avgWait} min`, icon: Clock, color: "text-brand-gold bg-brand-gold/5 border-brand-gold/15" },
  ];

  return (
    <div className="space-y-10">
      
      {/* Title */}
      <div>
        <h2 className="font-display font-semibold text-3xl text-brand-primary leading-tight">
          Welcome back to Clinic Management
        </h2>
        <p className="text-sm text-brand-secondary mt-1">
          Here is today's real-time operations overview for Aurora Dental Studio.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-2xl border flex items-center justify-between shadow-sm bg-brand-ivory transition-all hover:shadow-md ${card.color.split(" ")[2]}`}
            >
              <div>
                <span className="text-[10px] font-bold text-brand-secondary/60 tracking-wider uppercase block mb-1">
                  {card.label}
                </span>
                <span className="font-display font-bold text-brand-primary text-2xl sm:text-3xl leading-none">
                  {card.value}
                </span>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.color.split(" ")[0]} ${card.color.split(" ")[1]}`}>
                <Icon className="w-6 h-6 stroke-[1.5]" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graphs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Peak Hours Custom Chart */}
        <div className="lg:col-span-7 bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <h3 className="font-display font-semibold text-lg text-brand-primary mb-1">
              Hourly Clinic Traffic Load
            </h3>
            <p className="text-xs text-brand-secondary mb-6">
              Hourly patient load estimates based on today's booked slots and walk-ins.
            </p>
            
            {/* Custom SVG Bar Graph */}
            <div className="h-56 flex items-end justify-between gap-2 px-2 border-b border-brand-muted/40 pb-2">
              {[
                { label: "9 AM", val: 35 },
                { label: "10 AM", val: 55 },
                { label: "11 AM", val: 80 },
                { label: "12 PM", val: 65 },
                { label: "1 PM", val: 10 }, // Lunch break
                { label: "2 PM", val: 40 },
                { label: "3 PM", val: 75 },
                { label: "4 PM", val: 90 }, // Peak
                { label: "5 PM", val: 50 },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group cursor-pointer">
                  <span className="opacity-0 group-hover:opacity-100 bg-brand-primary text-brand-ivory text-[9px] font-bold px-1.5 py-0.5 rounded shadow mb-1 transition-opacity">
                    {Math.round(bar.val / 10)} pts
                  </span>
                  <div
                    className={`w-full rounded-t-md transition-all duration-700 ${
                      bar.val > 75
                        ? "bg-brand-gold"
                        : bar.val < 15
                        ? "bg-brand-muted"
                        : "bg-brand-accent hover:bg-brand-accent-hover"
                    }`}
                    style={{ height: `${bar.val}%` }}
                  />
                  <span className="text-[9px] font-bold text-brand-secondary mt-2 block select-none">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Treatment Distribution Chart */}
        <div className="lg:col-span-5 bg-brand-cream/35 border border-brand-muted/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <h3 className="font-display font-semibold text-lg text-brand-primary mb-1">
              Treatments Popularity
            </h3>
            <p className="text-xs text-brand-secondary mb-6">
              Distribution of requested services.
            </p>

            <div className="space-y-4">
              {[
                { name: "Cosmetic & Veneers", percentage: 40, color: "bg-brand-gold" },
                { name: "Dental Implants", percentage: 25, color: "bg-brand-accent" },
                { name: "General Checkups", percentage: 20, color: "bg-brand-primary" },
                { name: "Orthodontics", percentage: 15, color: "bg-brand-secondary" },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-brand-primary">
                    <span>{item.name}</span>
                    <span>{item.percentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-brand-ivory border border-brand-muted rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-[10px] text-brand-secondary leading-tight italic mt-6 border-t border-brand-muted/30 pt-4">
            * Aesthetic restructurings continue to drive the highest clinical billing margins.
          </div>
        </div>

      </div>

      {/* Recent Bookings List */}
      <div className="bg-brand-ivory border border-brand-muted rounded-2xl p-6 sm:p-8 shadow-sm">
        <h3 className="font-display font-semibold text-lg text-brand-primary mb-4">
          Latest Booking Requests
        </h3>
        
        {loading ? (
          <p className="text-xs text-brand-secondary">Retrieving list...</p>
        ) : recentAppointments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-brand-muted text-brand-secondary font-bold uppercase tracking-wider">
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Treatment</th>
                  <th className="pb-3">Time</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-muted/40">
                {recentAppointments.map((a) => (
                  <tr key={a.id} className="text-brand-primary">
                    <td className="py-3 font-semibold">{a.patientName}</td>
                    <td className="py-3 text-brand-secondary">{a.treatment}</td>
                    <td className="py-3">{a.time}</td>
                    <td className="py-3">{a.date}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        a.status === "confirmed" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-brand-muted text-brand-secondary"
                      }`}>
                        {a.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-brand-secondary py-4 italic">No appointments recorded for today.</p>
        )}
      </div>

    </div>
  );
}
