import { cva, type VariantProps } from "class-variance-authority";
import { type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border-2 border-foreground px-3 py-1 text-xs font-extrabold tracking-wide uppercase",
  {
    variants: {
      variant: {
        accent: "bg-accent text-accent-foreground",
        secondary: "bg-secondary text-white",
        tertiary: "bg-tertiary text-foreground",
        quaternary: "bg-quaternary text-foreground",
      },
    },
    defaultVariants: {
      variant: "accent",
    },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
