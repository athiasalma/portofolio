"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  MessageCircleHeart,
  Sparkles,
  MapPin,
  GraduationCap,
  Heart,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import type { SiteConfig } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function CoquetteRibbonSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 24C30 12 12 6 8 16C4 26 22 30 40 24Z"
        fill="var(--accent-soft)"
        stroke="var(--accent-primary)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 24C50 12 68 6 72 16C76 26 58 30 40 24Z"
        fill="var(--accent-soft)"
        stroke="var(--accent-primary)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M36 26L25 43"
        stroke="var(--accent-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M44 26L55 43"
        stroke="var(--accent-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="40"
        cy="24"
        r="5.5"
        fill="var(--accent-primary)"
      />
    </svg>
  );
}

export function HeroSection({ config }: { config: SiteConfig }) {
  const handleCvClick = () => {
    if (!config.cvUrl) {
      toast.info(
        "CV PDF aku lagi dipoles sedikit biar makin kinclong, kabari aku lewat kontak dulu ya! ✨"
      );
      return;
    }
    window.open(config.cvUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Background aesthetic glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full blur-3xl opacity-65"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft) 0%, var(--accent-surface) 55%, transparent 80%)",
          }}
        />
        <div className="absolute inset-0 coquette-grid-bg opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copywriting Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Open to Work Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {config.isOpenToWork ? (
                <Badge variant="success" className="px-3.5 py-1.5 shadow-xs">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  {config.openToWorkText}
                </Badge>
              ) : (
                <Badge variant="default" className="px-3.5 py-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  {config.roleTitle}
                </Badge>
              )}
            </div>

            {/* Greeting & Headline */}
            <div className="space-y-3">
              <p className="font-serif italic text-lg sm:text-xl text-[var(--accent-deep)]">
                Hai, kenalin aku {config.fullName} ✨
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E293B] leading-[1.15]">
                {config.headline}
              </h1>
              <p className="mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                {config.subheadline}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  onClick={handleCvClick}
                  className="w-full sm:w-auto"
                >
                  <Download className="h-4 w-4" />
                  Kepoin CV Aku Yuk!
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  asChild
                >
                  <a href="#kontak">
                    <MessageCircleHeart className="h-4 w-4 text-[var(--accent-primary)]" />
                    Gas Ngobrol Bareng!
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Quick Info Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-3 text-xs sm:text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
                {config.university}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
                {config.location}
              </span>
            </div>
          </motion.div>

          {/* Aesthetic Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Soft tilted backdrop card */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-[var(--accent-soft)]/55 border border-[var(--accent-border)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-2 rounded-[2.5rem] bg-[var(--accent-surface)] border border-[var(--accent-border)]"
              />

              {/* Ribbon accent on top */}
              <div className="absolute -top-6 left-1/2 z-20 -translate-x-1/2 drop-shadow-sm">
                <CoquetteRibbonSvg className="h-12 w-20" />
              </div>

              {/* Main Photo Frame */}
              <div className="relative z-10 overflow-hidden rounded-[2.25rem] border-4 border-white bg-[var(--accent-surface)] shadow-[0_24px_50px_-18px_rgba(244,114,182,0.35)] aspect-[4/4.6]">
                {config.profileImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={config.profileImageUrl}
                    alt={`Foto profil ${config.fullName}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#FFF5F7] via-white to-[#FCE7F3]/50">
                    <div className="relative mb-5 flex h-32 w-32 items-center justify-center rounded-full bg-white border-2 border-[var(--accent-soft)] shadow-md">
                      <span className="font-serif italic text-5xl font-bold text-[var(--accent-primary)]">
                        {config.nickname.charAt(0).toUpperCase()}
                      </span>
                      <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-sm">
                        <Heart className="h-4 w-4 fill-current" />
                      </span>
                    </div>
                    <p className="text-base font-bold text-[#1E293B]">
                      {config.fullName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {config.roleTitle}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[var(--accent-badge-text)] border border-[var(--accent-border)]">
                      <Sparkles className="h-3 w-3" />
                      Upload foto aku di Admin Panel ✨
                    </span>
                  </div>
                )}
              </div>

              {/* Floating cute badge 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.6,
                  ease: "easeInOut",
                }}
                className="absolute -left-4 bottom-12 z-20 hidden sm:flex items-center gap-2 rounded-2xl border border-[var(--accent-border)] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-surface)] text-[var(--accent-primary)]">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1E293B]">BerAKHLAK</p>
                  <p className="text-[11px] text-slate-500">Siap Melayani ✨</p>
                </div>
              </motion.div>

              {/* Floating cute badge 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.1,
                  ease: "easeInOut",
                }}
                className="absolute -right-3 top-14 z-20 hidden sm:flex items-center gap-2 rounded-2xl border border-[var(--accent-border)] bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-sm"
              >
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                <span className="text-xs font-bold text-[#1E293B]">
                  HR & Anjab Ready
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
