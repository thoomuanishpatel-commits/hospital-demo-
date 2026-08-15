import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Calendar, QrCode, Scan, ShieldAlert } from "lucide-react";
import AdminLogoutButton from "./AdminLogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // Protect admin layout server-side
  if (!session) {
    redirect("/admin/login");
  }

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Today's Queue", href: "/admin/queue", icon: Users },
    { label: "Appointments", href: "/admin/appointments", icon: Calendar },
    { label: "QR Generator", href: "/admin/qr-generator", icon: QrCode },
    { label: "QR Scanner", href: "/admin/qr-scanner", icon: Scan },
  ];

  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col md:flex-row font-sans text-brand-primary">
      {/* Sidebar Panel */}
      <aside className="w-full md:w-64 bg-brand-primary text-brand-ivory p-6 flex flex-col justify-between border-r border-brand-muted/10 shrink-0 md:min-h-screen">
        <div>
          {/* Header */}
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-base">
              A
            </div>
            <div>
              <span className="font-sans font-extrabold tracking-wider text-brand-ivory text-sm block">
                AURORA DENTAL
              </span>
              <span className="text-[9px] font-sans font-bold text-brand-gold tracking-widest uppercase block mt-0.5">
                Staff Console
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-xl hover:bg-brand-secondary/40 text-brand-ivory/80 hover:text-brand-ivory text-sm font-semibold transition-all"
                >
                  <Icon className="w-4 h-4 text-brand-gold stroke-[1.5]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="border-t border-brand-muted/10 pt-6 mt-8">
          <div className="flex items-start space-x-2 text-xs text-brand-ivory/60 bg-brand-ivory/5 border border-brand-ivory/10 rounded-lg p-3.5 mb-4">
            <ShieldAlert className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <div>
              <span className="block font-bold text-brand-ivory">
                {session.username} ({session.role.toUpperCase()})
              </span>
              <span className="block text-[10px] mt-0.5">Authorized Session</span>
            </div>
          </div>

          <AdminLogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 sm:p-12 overflow-y-auto max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
