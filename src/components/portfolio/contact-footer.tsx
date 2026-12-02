"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import { toast } from "sonner";
import type { SiteConfig } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatWhatsAppUrl } from "@/lib/utils";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactAndFooter({ config }: { config: SiteConfig }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      toast.success("Asik, email aku udah ke-copy! Ditunggu kabarnya ya~");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        `Browser nggak kasih izin copy otomatis, langsung catat aja ya: ${config.email}`
      );
    }
  };

  const whatsappUrl = formatWhatsAppUrl(
    config.whatsappNumber,
    `Halo ${config.nickname}! Aku lihat portofolio kamu dan pengen ngobrol lebih lanjut nih ✨`
  );

  return (
    <>
      <section
        id="kontak"
        className="py-16 sm:py-24 bg-gradient-to-b from-white via-[var(--accent-surface)] to-[var(--accent-surface)] scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="coquette-card rounded-[2.5rem] p-6 sm:p-12 overflow-hidden relative"
          >
            {/* Subtle decorative blush blob */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-50 blur-3xl"
              style={{ background: "var(--accent-soft)" }}
            />

            <div className="relative z-10 max-w-2xl space-y-3 mb-9">
              <Badge>
                <Sparkles className="h-3.5 w-3.5" />
                Yuk Saling Kenal!
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B] leading-tight">
                Lagi cari partner kerja tim SDM atau mau ngobrol santai? Gas aja!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Aku terbuka banget buat peluang kerja penuh waktu, program Management
                Trainee, magang HR/Administrasi Publik, atau sekadar diskusi bareng.
                Pilih kanal paling nyaman buat kamu di bawah ya!
              </p>
            </div>

            <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Email Card with One-Click Copy */}
              <div className="sm:col-span-2 rounded-3xl border border-[var(--accent-border)] bg-[var(--accent-surface)]/80 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--accent-primary)] border border-[var(--accent-border)] shadow-xs">
                    <Mail className="h-5 w-5" />
                  </div>
                  <Badge variant="outline">Paling Cepat Dibales</Badge>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    Email Aku
                  </p>
                  <p className="mt-0.5 text-base sm:text-lg font-bold text-[#1E293B] break-all">
                    {config.email}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button onClick={handleCopyEmail} className="flex-1 sm:flex-none">
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Udah Ke-copy!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Email Aku
                      </>
                    )}
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={`mailto:${config.email}`}>
                      Kirim Email
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* WhatsApp Card */}
              {whatsappUrl && (
                <motion.a
                  whileHover={{ y: -4 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl border border-[var(--accent-border)] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[var(--accent-soft)] hover:bg-[var(--accent-surface)]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#1E293B]">WhatsApp</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Mau chat cepet buat jadwal interview? Klik aja!
                    </p>
                  </div>
                </motion.a>
              )}

              {/* LinkedIn + Instagram stacked or side by side */}
              <div className="flex flex-col gap-4">
                {config.linkedinUrl && (
                  <motion.a
                    whileHover={{ y: -3 }}
                    href={config.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex-1 rounded-3xl border border-[var(--accent-border)] bg-white p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors hover:border-[var(--accent-soft)] hover:bg-[var(--accent-surface)]/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 border border-sky-100">
                        <LinkedinIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#1E293B]">
                          LinkedIn
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Yuk connect bareng aku!
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[var(--accent-primary)]" />
                  </motion.a>
                )}

                {config.instagramUrl && (
                  <motion.a
                    whileHover={{ y: -3 }}
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex-1 rounded-3xl border border-[var(--accent-border)] bg-white p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors hover:border-[var(--accent-soft)] hover:bg-[var(--accent-surface)]/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border border-[var(--accent-border)]">
                        <InstagramIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#1E293B]">
                          Instagram
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Intip keseharian & karya aku
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[var(--accent-primary)]" />
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[var(--accent-border)] bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm font-medium text-slate-600 flex items-center gap-1.5">
            <Heart className="h-4 w-4 text-[var(--accent-primary)] fill-[var(--accent-soft)] shrink-0" />
            <span>{config.footerNote}</span>
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} {config.fullName}</span>
            <span>•</span>
            <Link
              href="/admin"
              className="font-semibold text-slate-500 hover:text-[var(--accent-deep)] transition-colors"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
