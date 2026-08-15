import { cookies } from "next/headers";

export interface Session {
  userId: string;
  username: string;
  role: 'owner' | 'receptionist' | 'dentist';
  dentistId?: string;
}

export async function getSession(): Promise<Session | null> {
  try {
    const cookieStore = await cookies();
    const sessionVal = cookieStore.get("admin_session")?.value;
    if (!sessionVal) return null;
    
    const decoded = Buffer.from(sessionVal, "base64").toString("utf8");
    const session = JSON.parse(decoded) as Session;
    return session;
  } catch (error) {
    return null;
  }
}

export async function setSession(session: Session): Promise<void> {
  const cookieStore = await cookies();
  const encoded = Buffer.from(JSON.stringify(session)).toString("base64");
  cookieStore.set("admin_session", encoded, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours session duration
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}
