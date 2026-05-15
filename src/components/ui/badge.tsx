import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "muted";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const styles = {
    default:
      "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30",
    outline:
      "bg-transparent text-[#6c8a7a] border border-[#1a2422]",
    muted:
      "bg-[#0d1110] text-[#6c8a7a] border border-[#1a2422]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider",
        styles,
        className
      )}
      {...props}
    />
  );
}
