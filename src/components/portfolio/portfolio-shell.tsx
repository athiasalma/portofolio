"use client";

import React from "react";
import type { PortfolioData } from "@/lib/default-data";
import { getThemeCssVariables } from "@/lib/themes";
import { PortfolioNavbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSkillsSection } from "@/components/portfolio/about-skills-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { CertificatesSection } from "@/components/portfolio/certificates-section";
import { ContactAndFooter } from "@/components/portfolio/contact-footer";

export function PortfolioShell({ data }: { data: PortfolioData }) {
  const themeVars = getThemeCssVariables(
    data.config.accentTheme
  ) as React.CSSProperties;

  return (
    <div style={themeVars} className="min-h-screen bg-white text-[#334155]">
      <PortfolioNavbar config={data.config} />
      <main>
        <HeroSection config={data.config} />
        <AboutSkillsSection config={data.config} skills={data.skills} />
        <ExperienceSection experiences={data.experiences} />
        <ProjectsSection projects={data.projects} />
        <CertificatesSection certificates={data.certificates} />
      </main>
      <ContactAndFooter config={data.config} />
    </div>
  );
}
