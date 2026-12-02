"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  FolderCheck,
  Laptop,
  HeartHandshake,
  MessageCircleHeart,
  CheckCircle2,
  Palette,
  Sparkles,
  Award,
  Heart,
  Smile,
} from "lucide-react";
import type { SiteConfig, Skill } from "@prisma/client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PortfolioEmptyState } from "@/components/ui/portfolio-states";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  "clipboard-list": ClipboardList,
  "folder-check": FolderCheck,
  laptop: Laptop,
  "heart-handshake": HeartHandshake,
  "message-circle-heart": MessageCircleHeart,
  "check-circle": CheckCircle2,
  palette: Palette,
  award: Award,
  heart: Heart,
  smile: Smile,
  sparkles: Sparkles,
};

function SkillIcon({ icon }: { icon?: string | null }) {
  const IconComp = (icon && ICON_MAP[icon]) || Sparkles;
  return <IconComp className="h-5 w-5" />;
}

const PERSONALITY_HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    title: "Berorientasi Pelayanan",
    desc: "Suka banget bikin alur kerja dan layanan jadi nyaman buat pegawai maupun masyarakat.",
  },
  {
    icon: FolderCheck,
    title: "Rapi & Anti Berantakan",
    desc: "Urusan arsip, dokumen kepegawaian, sampai rekap data Excel? Aku pastikan tertata rapi.",
  },
  {
    icon: Smile,
    title: "Adaptif & Enak Diajak Kerja",
    desc: "Cepat nyambung sama tim lintas generasi dan terbuka buat belajar sistem HR baru.",
  },
];

function SkillGrid({ items }: { items: Skill[] }) {
  if (items.length === 0) {
    return (
      <PortfolioEmptyState
        title="Wah, bagian ini masih kosong melompong nih, nanti aku isi ya!"
        subtitle="Daftar keahlian untuk kategori ini bakal segera aku lengkapi di sini."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((skill, idx) => (
        <motion.div
          key={skill.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, delay: idx * 0.04 }}
          className="coquette-card coquette-card-hover rounded-3xl p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-surface)] text-[var(--accent-primary)] border border-[var(--accent-border)]">
                <SkillIcon icon={skill.icon} />
              </div>
              <Badge variant={skill.category === "HARD_SKILL" ? "default" : "outline"}>
                {skill.category === "HARD_SKILL" ? "Hard Skill" : "Soft Skill"}
              </Badge>
            </div>
            <h3 className="text-base font-bold text-[#1E293B] leading-snug">
              {skill.name}
            </h3>
            {skill.description && (
              <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                {skill.description}
              </p>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--accent-border)]/70">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-400">Tingkat Percaya Diri</span>
              <span className="text-[var(--accent-deep)]">{skill.level}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--accent-surface)]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-soft)] to-[var(--accent-primary)]"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function AboutSkillsSection({
  config,
  skills,
}: {
  config: SiteConfig;
  skills: Skill[];
}) {
  const hardSkills = skills.filter((s) => s.category === "HARD_SKILL");
  const softSkills = skills.filter((s) => s.category === "SOFT_SKILL");

  return (
    <div className="space-y-20 py-14 sm:py-20 bg-[var(--accent-surface)]/55 border-y border-[var(--accent-border)]/70">
      {/* About Me */}
      <section id="tentang" className="mx-auto max-w-6xl px-4 sm:px-6 scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="coquette-card rounded-[2rem] p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <Badge>
                <Sparkles className="h-3.5 w-3.5" />
                Tentang Aku
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
                {config.aboutTitle}
              </h2>
              <p className="text-sm text-slate-500">
                Sedikit cerita soal cara aku memandang dunia Manajemen SDM Aparatur,
                Human Resources, dan pelayanan publik modern.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-[#334155] leading-relaxed whitespace-pre-line">
                {config.bio}
              </p>

              <div className="grid gap-3.5 sm:grid-cols-3">
                {PERSONALITY_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-surface)]/75 p-4"
                    >
                      <Icon className="h-5 w-5 text-[var(--accent-primary)] mb-2" />
                      <p className="text-sm font-bold text-[#1E293B]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Core Skills */}
      <section id="keahlian" className="mx-auto max-w-6xl px-4 sm:px-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <Badge>
              <Award className="h-3.5 w-3.5" />
              Senjata Andalan Aku
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
              Keahlian Utama & Soft Skills
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-xl">
              Perpaduan skill teknis Manajemen SDM Aparatur, administrasi kepegawaian,
              dan soft skill biar kerja bareng tim makin lancar.
            </p>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">Semua ({skills.length})</TabsTrigger>
            <TabsTrigger value="hard">Hard Skills ({hardSkills.length})</TabsTrigger>
            <TabsTrigger value="soft">Soft Skills ({softSkills.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <SkillGrid items={skills} />
          </TabsContent>
          <TabsContent value="hard">
            <SkillGrid items={hardSkills} />
          </TabsContent>
          <TabsContent value="soft">
            <SkillGrid items={softSkills} />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
