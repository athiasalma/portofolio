"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowUpRight,
  Star,
  BookOpen,
  ExternalLink,
  Calendar,
  UserCheck,
  FolderHeart,
} from "lucide-react";
import type { Project } from "@prisma/client";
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

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["Semua", ...unique];
  }, [projects]);

  const filtered =
    selectedCategory === "Semua"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="karya"
      className="py-16 sm:py-24 bg-[var(--accent-surface)]/55 border-y border-[var(--accent-border)]/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <Badge>
              <Sparkles className="h-3.5 w-3.5" />
              Bukan Sekadar Teori, Ini Praktiknya
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
              Portofolio & Studi Kasus Pilihan
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
              Kumpulan riset, skripsi, inovasi sistem informasi SDM, dan karya visual
              rekrutmen yang pernah aku garap. Klik kartunya buat kepoin detailnya ya!
            </p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-2xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--accent-primary)] text-white shadow-sm shadow-pink-200"
                        : "bg-white text-slate-600 border border-[var(--accent-border)] hover:border-[var(--accent-soft)] hover:text-[var(--accent-deep)]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <PortfolioEmptyState />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onClick={() => setActiveProject(project)}
                className="group coquette-card coquette-card-hover overflow-hidden rounded-[2rem] cursor-pointer flex flex-col"
              >
                {/* Thumbnail Area */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-gradient-to-br from-[var(--accent-surface)] via-white to-[var(--accent-soft)]/55 border-b border-[var(--accent-border)]">
                  {project.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center coquette-grid-bg">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-[var(--accent-primary)] shadow-md border border-[var(--accent-border)] mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <FolderHeart className="h-7 w-7" />
                      </div>
                      <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold text-[var(--accent-deep)] border border-[var(--accent-border)]">
                        {project.category}
                      </span>
                    </div>
                  )}

                  {/* Badges Overlay */}
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <Badge className="bg-white/95 backdrop-blur-sm shadow-xs">
                      {project.category}
                    </Badge>
                    {project.featured && (
                      <Badge variant="solid" className="shadow-xs">
                        <Star className="h-3 w-3 fill-current" />
                        Unggulan
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
                      {project.period && <span>{project.period}</span>}
                      {project.period && project.role && <span>•</span>}
                      {project.role && <span>{project.role}</span>}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1E293B] group-hover:text-[var(--accent-deep)] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--accent-border)]/70 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--accent-surface)] px-2.5 py-1 text-[11px] font-semibold text-slate-600 border border-[var(--accent-border)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--accent-badge-text)] group-hover:translate-x-0.5 transition-transform">
                      Kepoin Detail
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => !open && setActiveProject(null)}
      >
        <DialogContent className="max-w-2xl">
          {activeProject && (
            <div className="space-y-5">
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge>{activeProject.category}</Badge>
                  {activeProject.featured && (
                    <Badge variant="solid">
                      <Star className="h-3 w-3 fill-current" />
                      Karya Unggulan
                    </Badge>
                  )}
                </div>
                <DialogTitle className="text-xl sm:text-2xl">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-4 pt-1">
                  {activeProject.role && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <UserCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {activeProject.role}
                    </span>
                  )}
                  {activeProject.period && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {activeProject.period}
                    </span>
                  )}
                </DialogDescription>
              </DialogHeader>

              {activeProject.thumbnailUrl && (
                <div className="overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeProject.thumbnailUrl}
                    alt={activeProject.title}
                    className="max-h-72 w-full object-cover"
                  />
                </div>
              )}

              <div className="rounded-2xl bg-[var(--accent-surface)]/80 border border-[var(--accent-border)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)] mb-1 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Ringkasan Singkat
                </p>
                <p className="text-sm font-medium text-[#334155]">
                  {activeProject.summary}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-[#1E293B]">
                  Cerita & Proses Pengerjaan
                </h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {activeProject.description}
                </p>
              </div>

              {activeProject.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[var(--accent-border)]">
                <Button
                  variant="ghost"
                  onClick={() => setActiveProject(null)}
                >
                  Tutup
                </Button>
                {activeProject.externalUrl && (
                  <Button asChild>
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat Dokumen / Tautan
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
