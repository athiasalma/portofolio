"use client";

import React, { useEffect, useState } from "react";
import { Save, Loader2, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { ACCENT_THEMES } from "@/lib/themes";
import { DEFAULT_SITE_CONFIG } from "@/lib/default-data";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { FileUpload } from "@/components/ui/file-upload";
import { PortfolioLoading } from "@/components/ui/portfolio-states";

interface SiteConfigFormState {
  fullName: string;
  nickname: string;
  roleTitle: string;
  headline: string;
  subheadline: string;
  aboutTitle: string;
  bio: string;
  location: string;
  university: string;
  accentTheme: string;
  isOpenToWork: boolean;
  openToWorkText: string;
  profileImageUrl: string | null;
  cvUrl: string | null;
  email: string;
  linkedinUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
  footerNote: string;
}

function toFormState(data: typeof DEFAULT_SITE_CONFIG): SiteConfigFormState {
  return {
    fullName: data.fullName,
    nickname: data.nickname,
    roleTitle: data.roleTitle,
    headline: data.headline,
    subheadline: data.subheadline,
    aboutTitle: data.aboutTitle,
    bio: data.bio,
    location: data.location,
    university: data.university,
    accentTheme: data.accentTheme,
    isOpenToWork: data.isOpenToWork,
    openToWorkText: data.openToWorkText,
    profileImageUrl: data.profileImageUrl ?? null,
    cvUrl: data.cvUrl ?? null,
    email: data.email,
    linkedinUrl: data.linkedinUrl ?? "",
    instagramUrl: data.instagramUrl ?? "",
    whatsappNumber: data.whatsappNumber ?? "",
    footerNote: data.footerNote,
  };
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteConfigFormState>(
    toFormState(DEFAULT_SITE_CONFIG)
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/settings", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            setForm(toFormState(json.data));
          }
        }
      } catch {
        toast.error("Gagal memuat pengaturan web.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menyimpan pengaturan.");
        return;
      }
      toast.success(json.message || "Pengaturan berhasil disimpan ✨");
    } catch {
      toast.error("Ada gangguan koneksi saat menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  const update = <K extends keyof SiteConfigFormState>(
    key: K,
    value: SiteConfigFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <AdminShell
      title="Pengaturan Web Portofolio"
      subtitle="Ubah profil, headline Hero, tema pink pastel, status Open to Work, serta foto profil dan CV PDF."
    >
      {loading ? (
        <PortfolioLoading message="Bentar ya, lagi nyiapin data terbaik aku..." />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 pb-12">
          {/* Status Open to Work & Tema Warna */}
          <Card>
            <CardHeader>
              <CardTitle>Status & Tema Warna Pastel</CardTitle>
              <CardDescription>
                Pilih nuansa soft pink favorit aku dan atur badge Open to Work.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#FCE7F3] bg-[#FFF5F7] p-4">
                <div>
                  <p className="text-sm font-bold text-[#1E293B]">
                    Status &ldquo;Open to Work&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tampilkan badge hijau aktif di bagian Hero kalau aku lagi siap
                    menerima peluang kerja/magang.
                  </p>
                </div>
                <Switch
                  checked={form.isOpenToWork}
                  onCheckedChange={(checked) => update("isOpenToWork", checked)}
                />
              </div>

              {form.isOpenToWork && (
                <div className="space-y-2">
                  <Label htmlFor="openToWorkText">Teks Badge Open to Work</Label>
                  <Input
                    id="openToWorkText"
                    value={form.openToWorkText}
                    onChange={(e) => update("openToWorkText", e.target.value)}
                    placeholder="Open to Work • HR, People Ops & Administrasi Publik"
                  />
                </div>
              )}

              <div className="space-y-3">
                <Label>Preset Warna Aksen Pink Pastel</Label>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {Object.values(ACCENT_THEMES).map((preset) => {
                    const selected = form.accentTheme === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => update("accentTheme", preset.id)}
                        className={`relative flex flex-col items-start gap-2 rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#F472B6] bg-[#FFF5F7] shadow-sm"
                            : "border-slate-100 bg-white hover:border-[#FBCFE8]"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-6 w-6 rounded-full border border-white shadow-xs"
                            style={{ backgroundColor: preset.primary }}
                          />
                          <span
                            className="h-6 w-6 rounded-full border border-white shadow-xs -ml-2"
                            style={{ backgroundColor: preset.soft }}
                          />
                          <span
                            className="h-6 w-6 rounded-full border border-slate-100 shadow-xs -ml-2"
                            style={{ backgroundColor: preset.surface }}
                          />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#1E293B]">
                            {preset.name}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {preset.vibe}
                          </p>
                        </div>
                        {selected && (
                          <span className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#F472B6] text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Media Vercel Blob: Foto Profil & CV PDF */}
          <Card>
            <CardHeader>
              <CardTitle>Foto Profil & File CV PDF (Vercel Blob)</CardTitle>
              <CardDescription>
                Unggah foto profil terbaik dan file CV terbaru dalam format PDF.
                File lama otomatis terhapus saat diganti.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <FileUpload
                label="Foto Profil Hero"
                acceptType="image"
                folder="profile"
                value={form.profileImageUrl}
                onChange={(url) => update("profileImageUrl", url)}
                helperText="Rekomendasi rasio potret 4:5 (JPG/PNG/WebP, maks 5MB)"
              />
              <FileUpload
                label="File CV (PDF)"
                acceptType="pdf"
                folder="cv"
                value={form.cvUrl}
                onChange={(url) => update("cvUrl", url)}
                helperText="Format PDF siap download lewat tombol 'Kepoin CV Aku Yuk!' (maks 10MB)"
              />
            </CardContent>
          </Card>

          {/* Identitas & Hero Copywriting */}
          <Card>
            <CardHeader>
              <CardTitle>Identitas & Teks Hero</CardTitle>
              <CardDescription>
                Atur perkenalan utama dan ringkasan diri di halaman depan.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nama Lengkap & Gelar</Label>
                  <Input
                    id="fullName"
                    required
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nickname">Nama Panggilan</Label>
                  <Input
                    id="nickname"
                    required
                    value={form.nickname}
                    onChange={(e) => update("nickname", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="roleTitle">Peran / Spesialisasi</Label>
                  <Input
                    id="roleTitle"
                    required
                    value={form.roleTitle}
                    onChange={(e) => update("roleTitle", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="university">Jurusan / Kampus</Label>
                  <Input
                    id="university"
                    required
                    value={form.university}
                    onChange={(e) => update("university", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Domisili / Lokasi</Label>
                  <Input
                    id="location"
                    required
                    value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="headline">Headline Hero</Label>
                <Textarea
                  id="headline"
                  required
                  rows={2}
                  value={form.headline}
                  onChange={(e) => update("headline", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subheadline">Subheadline Hero</Label>
                <Textarea
                  id="subheadline"
                  required
                  rows={3}
                  value={form.subheadline}
                  onChange={(e) => update("subheadline", e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-1 pt-2">
                <div className="space-y-2">
                  <Label htmlFor="aboutTitle">Judul Bagian About Me</Label>
                  <Input
                    id="aboutTitle"
                    required
                    value={form.aboutTitle}
                    onChange={(e) => update("aboutTitle", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio Lengkap Tentang Aku</Label>
                  <Textarea
                    id="bio"
                    required
                    rows={5}
                    value={form.bio}
                    onChange={(e) => update("bio", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Kontak, Sosial Media & Footer */}
          <Card>
            <CardHeader>
              <CardTitle>Kontak, Media Sosial & Footer</CardTitle>
              <CardDescription>
                Lengkapi akun sosial biar rekruter gampang menghubungi aku.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Utama</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber">
                    Nomor WhatsApp (Format 628xxx)
                  </Label>
                  <Input
                    id="whatsappNumber"
                    value={form.whatsappNumber}
                    onChange={(e) => update("whatsappNumber", e.target.value)}
                    placeholder="6281234567890"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedinUrl">URL LinkedIn</Label>
                  <Input
                    id="linkedinUrl"
                    value={form.linkedinUrl}
                    onChange={(e) => update("linkedinUrl", e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagramUrl">URL Instagram</Label>
                  <Input
                    id="instagramUrl"
                    value={form.instagramUrl}
                    onChange={(e) => update("instagramUrl", e.target.value)}
                    placeholder="https://instagram.com/username"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="footerNote">Teks Footer</Label>
                <Input
                  id="footerNote"
                  required
                  value={form.footerNote}
                  onChange={(e) => update("footerNote", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Sticky Save Bar */}
          <div className="flex items-center justify-end gap-3">
            <Button type="submit" size="lg" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Menyimpan perubahan...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Simpan Semua Pengaturan
                  <Sparkles className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
