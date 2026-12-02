"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, MessageCircleHeart, Lock } from "lucide-react";
import type { SiteConfig } from "@prisma/client";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Tentang Aku", href: "#tentang" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Karya", href: "#karya" },
  { label: "Sertifikat", href: "#sertifikat" },
];

export function PortfolioNavbar({ config }: { config: SiteConfig }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between rounded-3xl border border-[var(--accent-border)] bg-white/85 px-4 py-2.5 backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(244,114,182,0.22)]">
          {/* Brand */}
          <a
            href="#beranda"
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--accent-surface)] text-[var(--accent-primary)] border border-[var(--accent-border)] transition-transform duration-200 group-hover:rotate-6">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-[#1E293B]">
                {config.nickname}
                <span className="text-[var(--accent-primary)]">.</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 leading-none">
                MSDM Aparatur & HR
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--accent-surface)] hover:text-[var(--accent-deep)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-2">
            <Button size="sm" asChild>
              <a href="#kontak">
                <MessageCircleHeart className="h-4 w-4" />
                Gas Ngobrol Bareng!
              </a>
            </Button>
            <Link
              href="/admin"
              title="Admin Panel"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] text-slate-400 transition-colors hover:bg-[var(--accent-surface)] hover:text-[var(--accent-deep)]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="sr-only">Admin Panel</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Buka menu navigasi"
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)] text-[var(--accent-deep)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-3xl border border-[var(--accent-border)] bg-white p-4 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-deep)]"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-3 flex items-center gap-2 pt-3 border-t border-[var(--accent-border)]">
                  <Button
                    className="flex-1"
                    onClick={() => setMobileOpen(false)}
                    asChild
                  >
                    <a href="#kontak">
                      <MessageCircleHeart className="h-4 w-4" />
                      Gas Ngobrol Bareng!
                    </a>
                  </Button>
                  <Button variant="soft" size="icon" asChild>
                    <Link href="/admin" title="Admin Panel">
                      <Lock className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
