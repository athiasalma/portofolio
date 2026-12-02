"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  ZoomIn,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";
import type { Certificate } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PortfolioEmptyState } from "@/components/ui/portfolio-states";

export function CertificatesSection({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  return (
    <section
      id="sertifikat"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 scroll-mt-20"
    >
      <div className="space-y-2 mb-10">
        <Badge>
          <Award className="h-3.5 w-3.5" />
          Bukti Nyata Terus Belajar
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
          Sertifikat & Penghargaan
        </h2>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Pelatihan, workshop, dan sertifikasi yang aku ikuti buat terus upgrade skill
          di bidang SDM dan administrasi. Klik kartunya buat lihat tampilan penuh ya!
        </p>
      </div>

      {certificates.length === 0 ? (
        <PortfolioEmptyState />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group coquette-card coquette-card-hover rounded-3xl overflow-hidden text-left flex flex-col cursor-pointer"
            >
              {/* Certificate Preview */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[var(--accent-surface)] via-white to-[var(--accent-soft)]/50 border-b border-[var(--accent-border)]">
                {cert.imageUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[var(--accent-deep)] shadow-sm opacity-90 group-hover:scale-110 transition-transform">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--accent-primary)] border border-[var(--accent-border)] shadow-sm mb-2.5 group-hover:rotate-6 transition-transform">
                      <Award className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-badge-text)]">
                      <Sparkles className="h-3 w-3" />
                      Klik buat detail
                    </span>
                  </div>
                )}
              </div>

              {/* Meta */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <p className="text-[11px] font-semibold text-[var(--accent-badge-text)] mb-1">
                    {cert.issuedDate}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-[#1E293B] leading-snug line-clamp-2 group-hover:text-[var(--accent-deep)] transition-colors">
                    {cert.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500 flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span className="truncate">{cert.issuer}</span>
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Full-size Lightbox Modal */}
      <Dialog
        open={Boolean(activeCert)}
        onOpenChange={(open) => !open && setActiveCert(null)}
      >
        <DialogContent className="max-w-3xl">
          {activeCert && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle>{activeCert.title}</DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-4 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-deep)]">
                    <Building2 className="h-3.5 w-3.5" />
                    {activeCert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {activeCert.issuedDate}
                  </span>
                </DialogDescription>
              </DialogHeader>

              {activeCert.imageUrl ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeCert.imageUrl}
                    alt={activeCert.title}
                    className="max-h-[65vh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--accent-soft)] bg-[var(--accent-surface)] py-10 px-6 text-center">
                  <Award className="h-10 w-10 text-[var(--accent-primary)] mb-2" />
                  <p className="text-sm font-semibold text-[#334155]">
                    Gambar sertifikat belum diunggah nih!
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Nanti aku upload scan sertifikat aslinya lewat Admin Panel ya ✨
                  </p>
                </div>
              )}

              {activeCert.description && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeCert.description}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[var(--accent-border)]">
                <Button variant="ghost" onClick={() => setActiveCert(null)}>
                  Tutup
                </Button>
                {activeCert.credentialUrl && (
                  <Button asChild>
                    <a
                      href={activeCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verifikasi Kredensial
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
