"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function DoctorLogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        router.refresh();
        router.push("/doctor/login");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center justify-center space-x-2 p-3 bg-red-950/20 hover:bg-red-900/30 text-red-400 hover:text-red-300 rounded-xl text-sm font-semibold transition-all border border-red-900/20"
    >
      <LogOut className="w-4 h-4" />
      <span>Sign Out Console</span>
    </button>
  );
}
