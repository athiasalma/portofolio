import React, { Suspense } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { PortfolioLoading } from "@/components/ui/portfolio-states";

async function PortfolioContent() {
  const data = await getPortfolioData();
  return <PortfolioShell data={data} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <PortfolioLoading message="Bentar ya, lagi nyiapin data terbaik aku..." />
        </div>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}
