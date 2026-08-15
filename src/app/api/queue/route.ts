import { NextResponse } from "next/server";
import { db, QueueEntry } from "@/lib/db";
import { getSession } from "@/lib/auth";
import crypto from "crypto";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dentistId = searchParams.get("dentistId");
    
    const entries = db.getQueueEntries();
    const todayStr = new Date().toISOString().split("T")[0];

    // Filter for today's entries
    const todayEntries = entries.filter((e) => {
      const entryDate = e.arrivalTime.split("T")[0];
      return entryDate === todayStr;
    });

    const filtered = dentistId
      ? todayEntries.filter((e) => e.dentistId === dentistId)
      : todayEntries;

    // Calculate queue metrics
    const waiting = filtered.filter((e) => e.status === "waiting");
    const serving = filtered.filter((e) => e.status === "serving");
    const completed = filtered.filter((e) => e.status === "completed");
    const noShows = filtered.filter((e) => e.status === "no_show");

    return NextResponse.json({
      entries: filtered,
      metrics: {
        total: filtered.length,
        waitingCount: waiting.length,
        servingCount: serving.length,
        completedCount: completed.length,
        noShowCount: noShows.length,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Join Queue (For Walk-ins)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { patientName, phone, treatment, dentistId, priority, priorityReason } = body;

    if (!patientName || !phone || !treatment || !dentistId) {
      return NextResponse.json({ error: "Required fields are missing" }, { status: 400 });
    }

    const settings = db.getSettings();
    if (settings.isClosed) {
      return NextResponse.json({ error: "Clinic is closed today" }, { status: 400 });
    }

    // Determine prefix
    const dentists = db.getDentists();
    const dentist = dentists.find((d) => d.id === dentistId);
    // Walk-ins use the dentist prefix too to direct them to the correct queue!
    const prefix = dentist?.queuePrefix || "A";

    const entries = db.getQueueEntries();
    const todayStr = new Date().toISOString().split("T")[0];

    const prefixEntriesToday = entries.filter((q) => {
      const entryDate = q.arrivalTime.split("T")[0];
      return entryDate === todayStr && q.queueNumber.startsWith(prefix);
    });

    const nextSeq = prefixEntriesToday.length + 1;
    const queueNumber = `${prefix}-${nextSeq.toString().padStart(3, "0")}`;

    const newEntry: QueueEntry = {
      id: crypto.randomUUID(),
      queueNumber,
      patientName,
      phone,
      treatment,
      dentistId,
      type: "walk_in",
      status: "waiting",
      priority: priority || "normal",
      priorityReason: priorityReason || "",
      arrivalTime: new Date().toISOString(),
    };

    db.saveQueueEntry(newEntry);

    return NextResponse.json({
      success: true,
      queueEntry: newEntry,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Manage Queue State (CALL NEXT, COMPLETE, SKIP, etc.) - Restricted to authenticated session
export async function PUT(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, action, priority, dentistId, treatment } = body;

    const entries = db.getQueueEntries();
    const todayStr = new Date().toISOString().split("T")[0];

    // 1. If it's a "Call Next" global trigger for a specific dentist or generally
    if (action === "call_next_global") {
      const targetDentistId = dentistId || session.dentistId;
      if (!targetDentistId) {
        return NextResponse.json({ error: "Dentist selection is required to call next" }, { status: 400 });
      }

      // Find all waiting patients for today for this dentist
      const todayWaiting = entries.filter((e) => {
        const entryDate = e.arrivalTime.split("T")[0];
        return entryDate === todayStr && e.dentistId === targetDentistId && e.status === "waiting";
      });

      if (todayWaiting.length === 0) {
        return NextResponse.json({ error: "No waiting patients in this queue" }, { status: 400 });
      }

      // Sort waiting queue: priority first, then arrivalTime
      todayWaiting.sort((a, b) => {
        if (a.priority === "priority" && b.priority !== "priority") return -1;
        if (a.priority !== "priority" && b.priority === "priority") return 1;
        return new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime();
      });

      const nextPatient = todayWaiting[0];

      // Mark any currently serving patient for this dentist as completed first
      const currentlyServing = entries.filter((e) => {
        const entryDate = e.arrivalTime.split("T")[0];
        return entryDate === todayStr && e.dentistId === targetDentistId && e.status === "serving";
      });
      currentlyServing.forEach((e) => {
        e.status = "completed";
        e.completedTime = new Date().toISOString();
        db.saveQueueEntry(e);
        if (e.appointmentId) {
          const app = db.getAppointments().find((a) => a.id === e.appointmentId);
          if (app) {
            app.status = "completed";
            db.saveAppointment(app);
          }
        }
      });

      // Call the next patient
      nextPatient.status = "serving";
      nextPatient.calledTime = new Date().toISOString();
      db.saveQueueEntry(nextPatient);
      if (nextPatient.appointmentId) {
        const app = db.getAppointments().find((a) => a.id === nextPatient.appointmentId);
        if (app) {
          app.status = "in_treatment";
          db.saveAppointment(app);
        }
      }

      return NextResponse.json({ success: true, called: nextPatient });
    }

    // 2. Otherwise update specific queue entry status
    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const entry = entries.find((e) => e.id === id);
    if (!entry) {
      return NextResponse.json({ error: "Queue entry not found" }, { status: 404 });
    }

    if (action === "serving") {
      // Mark others as completed
      const dentistQueue = entries.filter((e) => {
        const entryDate = e.arrivalTime.split("T")[0];
        return entryDate === todayStr && e.dentistId === entry.dentistId && e.status === "serving" && e.id !== entry.id;
      });
      dentistQueue.forEach((e) => {
        e.status = "completed";
        e.completedTime = new Date().toISOString();
        db.saveQueueEntry(e);
      });

      entry.status = "serving";
      entry.calledTime = new Date().toISOString();
      if (entry.appointmentId) {
        const app = db.getAppointments().find((a) => a.id === entry.appointmentId);
        if (app) {
          app.status = "in_treatment";
          db.saveAppointment(app);
        }
      }
    } else if (action === "completed") {
      entry.status = "completed";
      entry.completedTime = new Date().toISOString();
      if (entry.appointmentId) {
        const app = db.getAppointments().find((a) => a.id === entry.appointmentId);
        if (app) {
          app.status = "completed";
          db.saveAppointment(app);
        }
      }
    } else if (action === "skip" || action === "no_show") {
      entry.status = "no_show";
      if (entry.appointmentId) {
        const app = db.getAppointments().find((a) => a.id === entry.appointmentId);
        if (app) {
          app.status = "no_show";
          db.saveAppointment(app);
        }
      }
    } else if (action === "cancel") {
      entry.status = "skipped"; // cancelled
    } else if (action === "recall") {
      // Just update calledTime to trigger public screen chimes
      entry.calledTime = new Date().toISOString();
    } else if (action === "priority") {
      entry.priority = priority;
    } else if (action === "update") {
      if (dentistId) entry.dentistId = dentistId;
      if (treatment) entry.treatment = treatment;
    }

    db.saveQueueEntry(entry);
    return NextResponse.json({ success: true, queueEntry: entry });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
