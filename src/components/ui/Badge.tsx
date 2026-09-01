import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "neutral";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors",
        {
          "bg-navy-50 text-navy-700 border-navy-200": variant === "default",
          "bg-stone-100 text-stone-700 border-stone-200": variant === "neutral",
          "bg-emerald-50 text-emerald-800 border-emerald-200": variant === "success",
          "bg-amber-50 text-amber-800 border-amber-200": variant === "warning",
        },
        className
      )}
      {...props}
    />
  );
}
