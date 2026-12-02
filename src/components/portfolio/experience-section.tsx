"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  CalendarHeart,
  MapPin,
  CheckCircle2,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import type { Experience } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PortfolioEmptyState } from "@/components/ui/portfolio-states";

const TYPE_META: Record<
  string,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  INTERNSHIP: { label: "Magang", icon: Briefcase },
  ORGANIZATION: { label: "Organisasi", icon: Users },
  COMMITTEE: { label: "Kepanitiaan", icon: CalendarHeart },
};

const FILTER_OPTIONS = [
  { key: "ALL", label: "Semua Jejak" },
  { key: "INTERNSHIP", label: "Magang" },
  { key: "ORGANIZATION", label: "Organisasi" },
  { key: "COMMITTEE", label: "Kepanitiaan" },
];

export function ExperienceSection({
  experiences,
}: {
  experiences: Experience[];
}) {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [previewExp, setPreviewExp] = useState<Experience | null>(null);

  const filtered =
    activeFilter === "ALL"
      ? experiences
      : experiences.filter((e) => e.type === activeFilter);

  return (
    <section
      id="pengalaman"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <Badge>
            <Sparkles className="h-3.5 w-3.5" />
            Jejak Langkah & Karya Aku
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
            Pengalaman Magang & Organisasi
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
            Dari magang di instansi pemerintahan dan tim HR perusahaan, sampai aktif
            bikin acara kampus — ini cerita perjalanan belajar aku.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveFilter(opt.key)}
                className={`rounded-2xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent-primary)] text-white shadow-sm shadow-pink-200"
                    : "bg-[var(--accent-surface)] text-slate-600 border border-[var(--accent-border)] hover:border-[var(--accent-soft)] hover:text-[var(--accent-deep)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <PortfolioEmptyState />
      ) : (
        <div className="relative space-y-6 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[var(--accent-primary)] before:via-[var(--accent-soft)] before:to-transparent sm:before:left-[23px]">
          {filtered.map((exp, idx) => {
            const meta = TYPE_META[exp.type] || TYPE_META.INTERNSHIP;
            const TypeIcon = meta.icon;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline dot */}
                <span className="absolute left-0 top-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border-2 border-white bg-[var(--accent-surface)] text-[var(--accent-primary)] shadow-md ring-2 ring-[var(--accent-border)]">
                  <TypeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <div className="coquette-card coquette-card-hover rounded-3xl p-5 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge>{meta.label}</Badge>
                        <span className="text-xs font-semibold text-slate-400">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1E293B] pt-1">
                        {exp.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[var(--accent-deep)]">
                        <span>{exp.organization}</span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {exp.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setPreviewExp(exp)}
                        className="group relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)] cursor-pointer"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={exp.imageUrl}
                          alt={exp.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-slate-900/20 opacity-0 transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-5 w-5 text-white" />
                        </span>
                      </button>
                    )}
                  </div>

                  <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-[var(--accent-border)]/70 pt-4">
                      {exp.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-sm text-[#334155]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Photo Preview Dialog */}
      <Dialog
        open={Boolean(previewExp)}
        onOpenChange={(open) => !open && setPreviewExp(null)}
      >
        <DialogContent className="max-w-2xl">
          {previewExp && (
            <>
              <DialogHeader>
                <DialogTitle>{previewExp.title}</DialogTitle>
                <p className="text-sm text-slate-500">
                  {previewExp.organization} • {previewExp.startDate} —{" "}
                  {previewExp.endDate}
                </p>
              </DialogHeader>
              {previewExp.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewExp.imageUrl}
                    alt={previewExp.title}
                    className="max-h-[65vh] w-full object-contain"
                  />
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
