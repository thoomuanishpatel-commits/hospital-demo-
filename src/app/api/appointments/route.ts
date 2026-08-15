import { NextResponse } from "next/server";
import { db, Appointment } from "@/lib/db";
import { getSession } from "@/lib/auth";
import crypto from "crypto";

// Helper to convert time string (HH:MM) to minutes since midnight
function timeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
}

// Helper to convert minutes since midnight to HH:MM format
function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date"); // YYYY-MM-DD
    const dentistId = searchParams.get("dentistId");
    const isAdminView = searchParams.get("admin") === "true";
    const isRecentView = searchParams.get("recent") === "true";

    if (isRecentView) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const allAppointments = db.getAppointments();
      allAppointments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      return NextResponse.json(allAppointments);
    }

    if (!date) {
      return NextResponse.json({ error: "Date parameter is required" }, { status: 400 });
    }

    const allAppointments = db.getAppointments();
    const activeAppointments = allAppointments.filter(
      (a) => a.date === date && a.status !== "cancelled"
    );

    // If admin is viewing today's full appointment list, return them directly
    if (isAdminView) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const filtered = dentistId
        ? activeAppointments.filter((a) => a.dentistId === dentistId)
        : activeAppointments;
      return NextResponse.json(filtered);
    }

    // Otherwise, generate slots for patient scheduling
    if (!dentistId) {
      return NextResponse.json({ error: "DentistId parameter is required" }, { status: 400 });
    }

    const settings = db.getSettings();
    const startMinutes = timeToMinutes(settings.openingTime);
    const endMinutes = timeToMinutes(settings.closingTime);
    const lunchStartMin = timeToMinutes(settings.lunchStart);
    const lunchEndMin = timeToMinutes(settings.lunchEnd);
    const slotDur = settings.slotDuration;

    // Generate slots
    const slots = [];
    for (let min = startMinutes; min + slotDur <= endMinutes; min += slotDur) {
      // Skip slots during lunch break
      if (min >= lunchStartMin && min < lunchEndMin) {
        continue;
      }
      
      const timeStr = minutesToTime(min);
      const isBooked = activeAppointments.some(
        (a) => a.dentistId === dentistId && a.time === timeStr
      );

      slots.push({
        time: timeStr,
        available: !isBooked,
      });
    }

    return NextResponse.json({ slots });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { patientName, phone, email, treatment, dentistId, date, time } = body;

    // Validation
    if (!patientName || !phone || !email || !treatment || !dentistId || !date || !time) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Verify clinic is not closed
    const settings = db.getSettings();
    if (settings.isClosed) {
      return NextResponse.json({ error: "Clinic is closed" }, { status: 400 });
    }

    // Prevent double booking (mutex check)
    const allAppointments = db.getAppointments();
    const duplicate = allAppointments.find(
      (a) =>
        a.dentistId === dentistId &&
        a.date === date &&
        a.time === time &&
        a.status !== "cancelled"
    );

    if (duplicate) {
      return NextResponse.json(
        { error: "This time slot has already been booked. Please choose another slot." },
        { status: 409 }
      );
    }

    // Get dentist prefix for queueId
    const dentists = db.getDentists();
    const dentist = dentists.find((d) => d.id === dentistId);
    const prefix = dentist?.queuePrefix || "A";
    const queueId = `${prefix}-${time.replace(":", "")}`;

    const newAppointment: Appointment = {
      id: crypto.randomUUID(),
      patientName,
      phone,
      email,
      treatment,
      dentistId,
      date,
      time,
      status: "confirmed",
      qrToken: crypto.randomBytes(16).toString("hex"),
      queueId,
      createdAt: new Date().toISOString(),
    };

    db.saveAppointment(newAppointment);

    return NextResponse.json({
      success: true,
      appointment: newAppointment,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Allow admin/reception to update appointment status (checked_in, completed, etc.)
export async function PUT(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 });
    }

    const appointments = db.getAppointments();
    const appointment = appointments.find((a) => a.id === id);

    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
    }

    appointment.status = status;
    db.saveAppointment(appointment);

    return NextResponse.json({ success: true, appointment });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
