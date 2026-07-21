import { cn } from "@/lib/utils";
import type { EvidenceType } from "@/lib/types";
import { CheckCircle2, Sparkles, HelpCircle } from "lucide-react";

const styles: Record<EvidenceType, { class: string; icon: React.ComponentType<{ className?: string }> }> = {
  "Direct evidence": {
    class: "bg-chart-5/10 text-chart-5 ring-1 ring-chart-5/25",
    icon: CheckCircle2,
  },
  "Reasonable inference": {
    class: "bg-primary/10 text-primary ring-1 ring-primary/20",
    icon: Sparkles,
  },
  Speculation: {
    class: "bg-muted text-muted-foreground ring-1 ring-border",
    icon: HelpCircle,
  },
};

export function EvidenceChip({ type }: { type: EvidenceType }) {
  const cfg = styles[type];
  const Icon = cfg.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        cfg.class
      )}
    >
      <Icon className="size-3" />
      {type}
    </span>
  );
}
