"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FolderHeart,
  Sparkles,
  Award,
  Settings,
  ArrowRight,
  Database,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";
import type { PortfolioData } from "@/lib/default-data";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioLoading } from "@/components/ui/portfolio-states";

export default function AdminOverviewPage() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      const json = await res.json();
      setData(json);
    } catch {
      toast.error("Gagal memuat ringkasan data portofolio.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/portfolio", { cache: "no-store" });
        const json = await res.json();
        if (active) setData(json);
      } catch {
        if (active) toast.error("Gagal memuat ringkasan data portofolio.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal mengisi data awal.");
        return;
      }
      toast.success(json.message);
      await loadData();
    } catch {
      toast.error("Terjadi kesalahan saat mengisi data contoh.");
    } finally {
      setSeeding(false);
    }
  };

  return (
    <AdminShell
      title="Halo, Selamat Datang Kembali! ✨"
      subtitle="Atur semua konten portofolio, CV PDF, tema warna pastel, dan karya terbaik aku dari sini."
      action={
        <Button asChild>
          <Link href="/admin/settings">
            <Settings className="h-4 w-4" />
            Pengaturan Web
          </Link>
        </Button>
      }
    >
      {loading || !data ? (
        <PortfolioLoading message="Bentar ya, lagi nyiapin data terbaik aku..." />
      ) : (
        <div className="space-y-6">
          {/* Database Status Banner */}
          {data.isFallback ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-amber-900">
                    Mode Preview (Database Belum Terhubung)
                  </p>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    Saat ini web menampilkan data contoh bawaan. Hubungkan{" "}
                    <code className="font-semibold">DATABASE_URL</code> (Vercel
                    Postgres) dan jalankan{" "}
                    <code className="font-semibold">npx prisma db push</code>{" "}
                    agar semua perubahan dari Admin Panel tersimpan permanen.
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleSeed}
                disabled={seeding}
                className="shrink-0 border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
              >
                {seeding ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="h-4 w-4" />
                )}
                Coba Isi Data Awal
              </Button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-4 px-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-900">
                    Database Postgres Terhubung!
                  </p>
                  <p className="text-xs text-emerald-700">
                    Semua perubahan yang kamu simpan langsung live di halaman publik.
                  </p>
                </div>
              </div>
              {data.skills.length === 0 &&
                data.experiences.length === 0 &&
                data.projects.length === 0 && (
                  <Button
                    size="sm"
                    onClick={handleSeed}
                    disabled={seeding}
                  >
                    {seeding ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Database className="h-4 w-4" />
                    )}
                    Isi Data Contoh Starter
                  </Button>
                )}
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Pengalaman",
                count: data.experiences.length,
                href: "/admin/experiences",
                icon: Briefcase,
                desc: "Magang, organisasi & panitia",
              },
              {
                label: "Portofolio & Riset",
                count: data.projects.length,
                href: "/admin/projects",
                icon: FolderHeart,
                desc: "Skripsi, HRIS & infografis",
              },
              {
                label: "Keahlian",
                count: data.skills.length,
                href: "/admin/skills",
                icon: Sparkles,
                desc: "Hard skills & soft skills",
              },
              {
                label: "Sertifikat",
                count: data.certificates.length,
                href: "/admin/certificates",
                icon: Award,
                desc: "Pelatihan & penghargaan",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <Link key={stat.href} href={stat.href} className="group">
                  <Card className="coquette-card-hover h-full">
                    <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF5F7] text-[#F472B6] border border-[#FCE7F3]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#F472B6] group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div>
                        <p className="text-3xl font-extrabold text-[#1E293B]">
                          {stat.count}
                        </p>
                        <p className="text-sm font-bold text-[#334155] mt-0.5">
                          {stat.label}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {stat.desc}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* Current Config Snapshot */}
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle>Status Portofolio Saat Ini</CardTitle>
                <CardDescription>
                  Ringkasan profil dan media utama yang tampil di halaman depan.
                </CardDescription>
              </div>
              <Badge variant={data.config.isOpenToWork ? "success" : "muted"}>
                {data.config.isOpenToWork
                  ? "Status: Open to Work Aktif"
                  : "Status: Open to Work Nonaktif"}
              </Badge>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#FFF5F7] border border-[#FCE7F3] p-4">
                <p className="text-xs font-semibold text-slate-400">
                  Nama Tampilan
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E293B]">
                  {data.config.fullName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {data.config.roleTitle}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFF5F7] border border-[#FCE7F3] p-4">
                <p className="text-xs font-semibold text-slate-400">
                  Foto Profil & CV PDF
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E293B]">
                  Foto: {data.config.profileImageUrl ? "Sudah Diunggah ✅" : "Belum Diunggah"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  CV PDF: {data.config.cvUrl ? "Siap Diunduh ✅" : "Belum Diunggah"}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFF5F7] border border-[#FCE7F3] p-4">
                <p className="text-xs font-semibold text-slate-400">
                  Tema Warna Pastel
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E293B] capitalize">
                  {data.config.accentTheme.replace("-", " ")}
                </p>
                <Link
                  href="/admin/settings"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#DB2777] hover:underline"
                >
                  Ubah di Pengaturan
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminShell>
  );
}
