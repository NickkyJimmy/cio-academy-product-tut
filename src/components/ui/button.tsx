import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-bold transition-all duration-300 transition-bouncy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-foreground bg-accent text-accent-foreground shadow-pop motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 hover:shadow-pop-hover motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 active:shadow-pop-active",
        secondary:
          "border-foreground bg-transparent text-foreground hover:bg-tertiary",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  icon?: boolean;
}

export function Button({ className, variant, icon = false, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...props}>
      <span>{children}</span>
      {icon ? (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-foreground">
          <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
        </span>
      ) : null}
    </button>
  );
}
