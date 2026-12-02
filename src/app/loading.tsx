import { PortfolioLoading } from "@/components/ui/portfolio-states";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <PortfolioLoading message="Bentar ya, lagi nyiapin data terbaik aku..." />
    </div>
  );
}
