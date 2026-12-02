"use client";

import React from "react";
import { Sparkles, Heart } from "lucide-react";

export function PortfolioLoading({
  message = "Bentar ya, lagi nyiapin data terbaik aku...",
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
      <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-[var(--accent-surface)] border border-[var(--accent-border)] shadow-sm">
        <Sparkles className="h-7 w-7 text-[var(--accent-primary)] animate-pulse" />
        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white">
          <Heart className="h-2.5 w-2.5 fill-current" />
        </span>
      </div>
      <p className="text-base font-semibold text-[#334155]">{message}</p>
      <p className="mt-1 text-xs text-slate-400">
        Tunggu sebentar, nggak bakal lama kok ✨
      </p>
    </div>
  );
}

export function PortfolioEmptyState({
  title = "Wah, bagian ini masih kosong melompong nih, nanti aku isi ya!",
  subtitle = "Stay tuned! Aku lagi nyiapin konten paling keren buat ditampilkan di sini.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--accent-soft)] bg-[var(--accent-surface)]/70 px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--accent-primary)] shadow-xs border border-[var(--accent-border)]">
        <Sparkles className="h-5 w-5" />
      </div>
      <p className="text-sm sm:text-base font-semibold text-[#334155] max-w-md">
        {title}
      </p>
      <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-md">
        {subtitle}
      </p>
    </div>
  );
}
