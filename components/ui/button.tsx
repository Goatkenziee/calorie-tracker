import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50",
          variant === "default" &&
            "bg-primary text-primary-foreground shadow-sm hover:brightness-110 active:brightness-90",
          variant === "outline" &&
            "border border-border bg-transparent hover:bg-muted",
          variant === "ghost" && "hover:bg-muted",
          size === "sm" && "h-8 px-3 text-xs",
          size === "default" && "h-10 px-4",
          size === "lg" && "h-12 px-6",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
