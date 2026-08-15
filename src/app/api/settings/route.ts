import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const settings = db.getSettings();
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const settingsData = await request.json();
    
    // Simple validation
    if (
      !settingsData.openingTime ||
      !settingsData.closingTime ||
      !settingsData.lunchStart ||
      !settingsData.lunchEnd ||
      typeof settingsData.slotDuration !== "number" ||
      typeof settingsData.averageServiceDuration !== "number"
    ) {
      return NextResponse.json({ error: "Invalid settings format" }, { status: 400 });
    }

    db.saveSettings(settingsData);
    return NextResponse.json({ success: true, settings: settingsData });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
