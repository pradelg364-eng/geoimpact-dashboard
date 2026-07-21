import { cn } from "@/lib/utils";
import type { Confidence } from "@/lib/types";

const level: Record<Confidence, { bars: number; label: string; tone: string }> = {
  Low: { bars: 1, label: "Low confidence", tone: "text-muted-foreground" },
  Medium: { bars: 2, label: "Medium confidence", tone: "text-chart-4" },
  High: { bars: 3, label: "High confidence", tone: "text-chart-5" },
};

export function ConfidenceMeter({ value }: { value: Confidence }) {
  const cfg = level[value];
  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-end gap-0.5 h-4">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              "w-1 rounded-sm transition-colors",
              i === 1 ? "h-1.5" : i === 2 ? "h-2.5" : "h-4",
              i <= cfg.bars
                ? value === "High"
                  ? "bg-chart-5"
                  : value === "Medium"
                  ? "bg-chart-4"
                  : "bg-muted-foreground"
                : "bg-muted"
            )}
          />
        ))}
      </div>
      <span className={cn("text-sm font-medium", cfg.tone)}>{cfg.label}</span>
    </div>
  );
}
