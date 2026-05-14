import { type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export function Input({ className, label, id, ...props }: InputProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-xs font-bold tracking-[0.12em] text-foreground uppercase">
        {label}
      </label>
      <input
        id={id}
        className={cn(
          "min-h-12 rounded-[var(--radius-md)] border-2 border-input-border bg-input px-4 py-3 text-foreground shadow-[4px_4px_0_0_transparent] transition-all duration-300 transition-bouncy placeholder:text-muted-foreground focus-visible:border-accent focus-visible:shadow-[4px_4px_0_0_var(--accent)] focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </div>
  );
}
