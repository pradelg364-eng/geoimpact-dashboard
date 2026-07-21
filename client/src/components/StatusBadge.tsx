import { cn } from "@/lib/utils";
import type { AlertStatus } from "@/lib/types";

const styles: Record<AlertStatus, string> = {
  New: "bg-primary/10 text-primary ring-1 ring-primary/20",
  "Under Review": "bg-chart-4/10 text-chart-4 ring-1 ring-chart-4/25",
  Reviewed: "bg-muted text-muted-foreground ring-1 ring-border",
};

export function StatusBadge({ status }: { status: AlertStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        styles[status]
      )}
      data-testid={`badge-status-${status.replace(/\s/g, "-").toLowerCase()}`}
    >
      {status}
    </span>
  );
}
