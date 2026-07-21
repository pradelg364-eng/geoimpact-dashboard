import { cn } from "@/lib/utils";
import type { Alert } from "@/lib/types";
import { ImpactBadge } from "./ImpactBadge";
import { StatusBadge } from "./StatusBadge";
import { SourceLogo } from "./SourceLogo";
import { Pin, Flag, MapPin } from "lucide-react";
import { formatDate } from "@/lib/format";

export function AlertRow({
  alert,
  active,
  onSelect,
}: {
  alert: Alert;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      data-testid={`row-alert-${alert.id}`}
      className={cn(
        "group relative w-full text-left px-4 py-3 border-b border-border/70 transition-colors",
        active
          ? "bg-primary/5 border-l-2 border-l-primary"
          : "border-l-2 border-l-transparent hover:bg-muted/50"
      )}
    >
      {/* Top row: source + date + status */}
      <div className="flex items-center gap-2 mb-2">
        <SourceLogo name={alert.sourceName} size={22} />
        <span className="text-xs font-medium text-foreground/80 truncate">
          {alert.sourceName}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums shrink-0">
          · {formatDate(alert.publicationDate)}
        </span>
        <div className="ml-auto flex items-center gap-1.5 shrink-0">
          {alert.pinned && <Pin className="size-3 text-primary fill-primary" />}
          {alert.flagged && <Flag className="size-3 text-chart-4 fill-chart-4" />}
          <StatusBadge status={alert.status} />
        </div>
      </div>

      {/* Title */}
      <h3
        className={cn(
          "text-sm font-semibold leading-snug mb-2 line-clamp-2",
          active ? "text-foreground" : "text-foreground/90"
        )}
      >
        {alert.title}
      </h3>

      {/* Bottom row: location, category, impact */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3" />
          {alert.country}
        </span>
        <span className="text-xs text-muted-foreground">·</span>
        <span className="text-xs text-muted-foreground">{alert.category}</span>
        <div className="ml-auto">
          <ImpactBadge level={alert.impactLevel} />
        </div>
      </div>
    </button>
  );
}
