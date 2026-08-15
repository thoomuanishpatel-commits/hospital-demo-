import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID parameter is required" }, { status: 400 });
    }

    const entries = db.getQueueEntries();
    const entry = entries.find((e) => e.id === id);

    if (!entry) {
      return NextResponse.json({ error: "Queue entry not found" }, { status: 404 });
    }

    const todayStr = new Date().toISOString().split("T")[0];

    // Filter today's queue entries for this dentist
    const dentistEntries = entries.filter((e) => {
      const entryDate = e.arrivalTime.split("T")[0];
      return entryDate === todayStr && e.dentistId === entry.dentistId;
    });

    // Currently serving patient for this dentist
    const currentlyServingEntry = dentistEntries.find((e) => e.status === "serving");
    const currentlyServing = currentlyServingEntry ? currentlyServingEntry.queueNumber : "None";

    // Calculate people ahead
    // Filter out waiting entries
    const waitingList = dentistEntries.filter((e) => e.status === "waiting");
    
    // Sort waiting entries by priority level, then by arrival time
    waitingList.sort((a, b) => {
      if (a.priority === "priority" && b.priority !== "priority") return -1;
      if (a.priority !== "priority" && b.priority === "priority") return 1;
      return new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime();
    });

    const index = waitingList.findIndex((e) => e.id === entry.id);
    let peopleAhead = 0;
    
    if (entry.status === "serving") {
      peopleAhead = 0;
    } else if (entry.status === "waiting") {
      peopleAhead = index > -1 ? index : 0;
    } else {
      // Completed, skipped, etc.
      peopleAhead = -1;
    }

    const settings = db.getSettings();
    const estimatedWait = peopleAhead > -1 ? peopleAhead * settings.averageServiceDuration : 0;

    // Mask phone number for privacy
    const maskedPhone = entry.phone ? entry.phone.replace(/.(?=.{4})/g, "*") : "";

    return NextResponse.json({
      queueEntry: {
        id: entry.id,
        queueNumber: entry.queueNumber,
        patientName: entry.patientName,
        phone: maskedPhone,
        treatment: entry.treatment,
        dentistId: entry.dentistId,
        status: entry.status,
        arrivalTime: entry.arrivalTime,
        calledTime: entry.calledTime,
      },
      currentlyServing,
      peopleAhead,
      estimatedWait,
      settings: {
        isClosed: settings.isClosed,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
