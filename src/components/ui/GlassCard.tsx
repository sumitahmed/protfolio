import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "bg-card/50 backdrop-blur-lg rounded-2xl border border-white/10 p-4 md:p-6 shadow-2xl shadow-black/20 transition-all duration-300 hover:border-white/20",
        className
      )}
    >
      {children}
    </div>
  );
}
