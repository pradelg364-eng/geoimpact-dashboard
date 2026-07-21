import { cn } from "@/lib/utils";
import type { ImpactLevel } from "@/lib/types";

const styles: Record<ImpactLevel, string> = {
  Low: "bg-[hsl(var(--impact-low-bg))] text-[hsl(var(--impact-low))] ring-1 ring-[hsl(var(--impact-low)_/_0.25)]",
  Medium: "bg-[hsl(var(--impact-medium-bg))] text-[hsl(var(--impact-medium))] ring-1 ring-[hsl(var(--impact-medium)_/_0.25)]",
  High: "bg-[hsl(var(--impact-high-bg))] text-[hsl(var(--impact-high))] ring-1 ring-[hsl(var(--impact-high)_/_0.25)]",
};

const dots: Record<ImpactLevel, string> = {
  Low: "bg-[hsl(var(--impact-low))]",
  Medium: "bg-[hsl(var(--impact-medium))]",
  High: "bg-[hsl(var(--impact-high))]",
};

export function ImpactBadge({ level, size = "sm" }: { level: ImpactLevel; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm",
        styles[level]
      )}
      data-testid={`badge-impact-${level.toLowerCase()}`}
    >
      <span className={cn("size-1.5 rounded-full", dots[level])} />
      {level}
    </span>
  );
}
