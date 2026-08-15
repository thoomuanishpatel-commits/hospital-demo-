import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/db.json");

export interface Dentist {
  id: string;
  name: string;
  specialty: string;
  queuePrefix: "A" | "B" | "C";
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  treatment: string;
  dentistId: string;
  date: string;
  time: string;
  status: 'confirmed' | 'checked_in' | 'waiting' | 'in_treatment' | 'completed' | 'cancelled' | 'no_show';
  qrToken: string;
  queueId?: string;
  createdAt: string;
}

export interface QueueEntry {
  id: string;
  queueNumber: string;
  patientName: string;
  phone: string;
  treatment: string;
  dentistId: string;
  type: 'online' | 'walk_in';
  status: 'waiting' | 'serving' | 'completed' | 'skipped' | 'no_show';
  priority: 'normal' | 'priority';
  priorityReason?: string;
  arrivalTime: string;
  calledTime?: string;
  completedTime?: string;
  appointmentId?: string;
}

export interface ClinicSettings {
  openingTime: string;
  closingTime: string;
  lunchStart: string;
  lunchEnd: string;
  slotDuration: number;
  averageServiceDuration: number;
  isClosed: boolean;
}

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  role: 'owner' | 'receptionist' | 'dentist';
  dentistId?: string;
}

export interface DatabaseSchema {
  dentists: Dentist[];
  settings: ClinicSettings;
  users: User[];
  appointments: Appointment[];
  queue_entries: QueueEntry[];
}

interface GlobalWithDb {
  _dbState?: DatabaseSchema;
}

const globalWithDb = global as typeof globalThis & GlobalWithDb;

function readDb(): DatabaseSchema {
  if (globalWithDb._dbState) {
    return globalWithDb._dbState;
  }

  try {
    const data = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(data);
    globalWithDb._dbState = parsed;
    return parsed;
  } catch (error) {
    console.error("Error reading database:", error);
    const fallback: DatabaseSchema = {
      dentists: [],
      settings: {
        openingTime: "09:00",
        closingTime: "18:00",
        lunchStart: "13:00",
        lunchEnd: "14:00",
        slotDuration: 30,
        averageServiceDuration: 20,
        isClosed: false
      },
      users: [],
      appointments: [],
      queue_entries: []
    };
    globalWithDb._dbState = fallback;
    return fallback;
  }
}

function writeDb(data: DatabaseSchema): void {
  // Update memory cache (crucial for stateless environments like Vercel)
  globalWithDb._dbState = data;

  try {
    // Synchronous atomic write to disk (works locally, caught on Vercel)
    const tempPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tempPath, DB_PATH);
  } catch (error) {
    console.warn("Disk write failed (expected on read-only serverless hosts like Vercel). Falling back to in-memory state.", error);
  }
}

export const db = {
  getDentists: (): Dentist[] => {
    return readDb().dentists;
  },

  getSettings: (): ClinicSettings => {
    return readDb().settings;
  },

  saveSettings: (settings: ClinicSettings): void => {
    const data = readDb();
    data.settings = settings;
    writeDb(data);
  },

  getUsers: (): User[] => {
    return readDb().users;
  },

  getAppointments: (): Appointment[] => {
    return readDb().appointments;
  },

  saveAppointment: (appointment: Appointment): void => {
    const data = readDb();
    const index = data.appointments.findIndex((a) => a.id === appointment.id);
    if (index > -1) {
      data.appointments[index] = appointment;
    } else {
      data.appointments.push(appointment);
    }
    writeDb(data);
  },

  getQueueEntries: (): QueueEntry[] => {
    return readDb().queue_entries;
  },

  saveQueueEntry: (entry: QueueEntry): void => {
    const data = readDb();
    const index = data.queue_entries.findIndex((q) => q.id === entry.id);
    if (index > -1) {
      data.queue_entries[index] = entry;
    } else {
      data.queue_entries.push(entry);
    }
    writeDb(data);
  },

  // Helper to purge old queue entries if needed (e.g. daily resets)
  resetQueue: (): void => {
    const data = readDb();
    data.queue_entries = [];
    writeDb(data);
  }
};
