import { cva, type VariantProps } from "class-variance-authority";
import { type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  "relative rounded-[var(--radius-lg)] border-2 border-foreground bg-card p-6 transition-all duration-300 transition-bouncy motion-safe:hover:-rotate-1 motion-safe:hover:scale-[1.02]",
  {
    variants: {
      variant: {
        default: "shadow-sticker",
        featured: "shadow-sticker-featured",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface CardProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

export function Card({ className, variant, ...props }: CardProps) {
  return <article className={cn(cardVariants({ variant }), className)} {...props} />;
}
