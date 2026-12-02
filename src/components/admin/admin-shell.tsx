"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  Briefcase,
  FolderHeart,
  Sparkles,
  Award,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const SIDEBAR_LINKS = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Pengaturan Web", icon: Settings },
  { href: "/admin/experiences", label: "Pengalaman", icon: Briefcase },
  { href: "/admin/projects", label: "Portofolio & Riset", icon: FolderHeart },
  { href: "/admin/skills", label: "Keahlian (Skills)", icon: Sparkles },
  { href: "/admin/certificates", label: "Sertifikat", icon: Award },
];

export function AdminShell({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Udah keluar dari ruang admin! Sampai jumpa lagi ✨");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Gagal logout, coba lagi ya!");
    } finally {
      setLoggingOut(false);
    }
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="space-y-1.5">
      {SIDEBAR_LINKS.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all",
              active
                ? "bg-[#F472B6] text-white shadow-sm shadow-pink-200"
                : "text-slate-600 hover:bg-[#FFF5F7] hover:text-[#BE185D]"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FFF5F7]/70 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#FCE7F3] bg-white p-5 justify-between">
        <div className="space-y-7">
          <Link href="/admin" className="flex items-center gap-3 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF5F7] text-[#F472B6] border border-[#FCE7F3]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#1E293B]">
                Admin Portofolio
              </p>
              <p className="text-[11px] font-medium text-slate-400">
                Ruang Kontrol Aku ✨
              </p>
            </div>
          </Link>

          {renderNavLinks()}
        </div>

        <div className="space-y-2 pt-4 border-t border-[#FCE7F3]">
          <Button variant="soft" className="w-full justify-start" asChild>
            <Link href="/" target="_blank">
              <ExternalLink className="h-4 w-4" />
              Lihat Web Publik
            </Link>
          </Button>
          <Button
            variant="ghost"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full justify-start text-rose-500 hover:bg-rose-50 hover:text-rose-600"
          >
            {loggingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            Keluar
          </Button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#FCE7F3] bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#FFF5F7] text-[#F472B6] border border-[#FCE7F3]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-sm font-extrabold text-[#1E293B]">
            Admin Portofolio
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="soft" asChild>
            <Link href="/" target="_blank">
              <ExternalLink className="h-3.5 w-3.5" />
              Web
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FCE7F3] bg-[#FFF5F7] text-[#BE185D] cursor-pointer"
            aria-label="Toggle menu admin"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-xs lg:hidden">
          <div className="h-full w-72 bg-white p-5 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#1E293B]">
                  Menu Admin ✨
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-[#FFF5F7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setMobileOpen(false))}
            </div>

            <div className="space-y-2 pt-4 border-t border-[#FCE7F3]">
              <Button
                variant="ghost"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full justify-start text-rose-500 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:pl-68">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
