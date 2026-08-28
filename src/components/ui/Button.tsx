import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-navy-900 text-white hover:bg-navy-800": variant === "primary",
            "bg-stone-200 text-navy-900 hover:bg-stone-300": variant === "secondary",
            "border border-stone-300 bg-transparent hover:bg-stone-100 text-navy-900": variant === "outline",
            "bg-transparent hover:bg-stone-100 text-navy-900": variant === "ghost",
            "h-8 px-3 text-sm": size === "sm",
            "h-10 px-4 py-2": size === "md",
            "h-12 px-6 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
