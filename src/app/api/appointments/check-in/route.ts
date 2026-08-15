import { NextResponse } from "next/server";
import { db, QueueEntry, Appointment } from "@/lib/db";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { phone, appointmentId, qrToken } = await request.json();

    const appointments = db.getAppointments();
    let appointment: Appointment | undefined;

    if (qrToken) {
      appointment = appointments.find(
        (a) => a.qrToken === qrToken || (a.queueId && a.queueId.toLowerCase() === qrToken.toLowerCase())
      );
    } else if (appointmentId) {
      appointment = appointments.find(
        (a) => a.id === appointmentId || (a.queueId && a.queueId.toLowerCase() === appointmentId.toLowerCase())
      );
    } else if (phone) {
      // Find the latest confirmed appointment for this phone number today
      const todayStr = new Date().toISOString().split("T")[0];
      appointment = appointments.find(
        (a) =>
          a.phone.replace(/\D/g, "") === phone.replace(/\D/g, "") &&
          a.date === todayStr &&
          a.status === "confirmed"
      );
    }

    if (!appointment) {
      return NextResponse.json(
        { error: "No matching confirmed appointment found for today. Please consult the reception desk." },
        { status: 404 }
      );
    }

    if (appointment.status === "checked_in" || appointment.status === "waiting") {
      // Find the corresponding queue entry and return it
      const queueEntries = db.getQueueEntries();
      const existingEntry = queueEntries.find((q) => q.appointmentId === appointment?.id);
      if (existingEntry) {
        return NextResponse.json({
          success: true,
          checkedInAlready: true,
          queueEntry: existingEntry,
        });
      }
    }

    // 1. Update appointment status
    appointment.status = "checked_in";
    db.saveAppointment(appointment);

    // 2. Determine queue prefix and number
    const dentists = db.getDentists();
    const dentist = dentists.find((d) => d.id === appointment?.dentistId);
    const prefix = dentist?.queuePrefix || "A";

    const queueEntries = db.getQueueEntries();
    
    // Count how many entries exist today with this prefix
    const todayStr = new Date().toISOString().split("T")[0];
    const prefixEntriesToday = queueEntries.filter((q) => {
      const entryDate = q.arrivalTime.split("T")[0];
      return entryDate === todayStr && q.queueNumber.startsWith(prefix);
    });

    const nextSeq = prefixEntriesToday.length + 1;
    const queueNumber = `${prefix}-${nextSeq.toString().padStart(3, "0")}`;

    // 3. Create a queue entry
    const newQueueEntry: QueueEntry = {
      id: crypto.randomUUID(),
      queueNumber,
      patientName: appointment.patientName,
      phone: appointment.phone,
      treatment: appointment.treatment,
      dentistId: appointment.dentistId,
      type: "online",
      status: "waiting",
      priority: "normal",
      arrivalTime: new Date().toISOString(),
      appointmentId: appointment.id,
    };

    db.saveQueueEntry(newQueueEntry);

    return NextResponse.json({
      success: true,
      queueEntry: newQueueEntry,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
