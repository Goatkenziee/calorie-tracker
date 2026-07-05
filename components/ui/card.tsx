import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/40 bg-card p-4 shadow-sm transition",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
