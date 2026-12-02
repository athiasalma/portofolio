import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[var(--accent-border)] bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)]",
        solid:
          "border-transparent bg-[var(--accent-primary)] text-white",
        outline:
          "border-[var(--accent-soft)] bg-white text-[#334155]",
        success:
          "border-emerald-200 bg-emerald-50 text-emerald-700",
        muted:
          "border-slate-200 bg-slate-50 text-slate-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
