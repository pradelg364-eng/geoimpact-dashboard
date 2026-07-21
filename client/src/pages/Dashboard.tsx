import { useMemo } from "react";
import { useDashboard } from "@/lib/store";
import { AlertsFeed } from "@/components/AlertsFeed";
import { AssessmentPanel } from "@/components/AssessmentPanel";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles, Building2 } from "lucide-react";

export default function Dashboard() {
  const { alerts, selectedId } = useDashboard();
  const selected = useMemo(
    () => alerts.find((a) => a.id === selectedId) ?? alerts[0],
    [alerts, selectedId]
  );

  const stats = useMemo(() => {
    const highOpen = alerts.filter(
      (a) => a.impactLevel === "High" && a.status !== "Reviewed"
    ).length;
    const flagged = alerts.filter((a) => a.flagged).length;
    const newCount = alerts.filter((a) => a.status === "New").length;
    return { highOpen, flagged, newCount };
  }, [alerts]);

  return (
    <div
      className="grid h-[100dvh] w-full overflow-hidden bg-background text-foreground"
      style={{ gridTemplateColumns: "420px 1fr", gridTemplateRows: "auto 1fr" }}
    >
      {/* Header spans full width */}
      <header
        className="flex items-center justify-between px-5 h-14 border-b border-border bg-background z-20"
        style={{ gridColumn: "1 / -1" }}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Logo className="size-6 text-primary" />
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold tracking-tight">GeoImpact</span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                Government Affairs Intelligence
              </span>
              <span className="text-[11px] text-muted-foreground/70 hidden md:inline">
                · Designed by Nine Pradel with Perplexity
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 pl-4 border-l border-border">
            <Building2 className="size-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              Siemens Healthineers
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Header KPIs */}
          <div className="hidden lg:flex items-center gap-4 text-xs">
            <Kpi label="High-impact open" value={stats.highOpen} tone="high" />
            <Kpi label="Flagged" value={stats.flagged} tone="medium" />
            <Kpi label="New" value={stats.newCount} tone="new" />
          </div>
          <div className="hidden md:flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[11px] font-medium">
            <Sparkles className="size-3" />
            AI PoC · Public data only
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Left panel */}
      <div className="min-h-0 border-r border-border overflow-hidden">
        <AlertsFeed />
      </div>

      {/* Right panel */}
      <main className="min-h-0 overflow-y-auto scrollbar-thin overscroll-contain">
        {selected ? (
          <AssessmentPanel alert={selected} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            Select an alert to view its assessment.
          </div>
        )}
      </main>
    </div>
  );
}

function Kpi({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "high" | "medium" | "new";
}) {
  const tones = {
    high: "text-[hsl(var(--impact-high))]",
    medium: "text-[hsl(var(--impact-medium))]",
    new: "text-primary",
  };
  return (
    <div className="flex items-center gap-1.5">
      <span className={`text-sm font-semibold tabular-nums ${tones[tone]}`}>{value}</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
