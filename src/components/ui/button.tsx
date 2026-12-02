import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent-primary)] text-white shadow-sm shadow-pink-200/80 hover:bg-[var(--accent-primary-hover)] hover:shadow-md hover:shadow-pink-200",
        soft:
          "bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border border-[var(--accent-border)] hover:bg-[var(--accent-soft)]/60",
        outline:
          "border border-[var(--accent-soft)] bg-white text-[#334155] hover:bg-[var(--accent-surface)] hover:border-[var(--accent-primary)]",
        ghost:
          "text-[#334155] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-deep)]",
        destructive:
          "bg-rose-500 text-white hover:bg-rose-600 shadow-sm",
        link:
          "text-[var(--accent-badge-text)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-7 text-base",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
