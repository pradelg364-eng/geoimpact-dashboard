import { useState, useEffect } from "react";
import type { Alert } from "@/lib/types";
import { useDashboard } from "@/lib/store";
import { formatDateLong } from "@/lib/format";
import { ImpactBadge } from "./ImpactBadge";
import { ConfidenceMeter } from "./ConfidenceMeter";
import { EvidenceChip } from "./EvidenceChip";
import { SourceLogo } from "./SourceLogo";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  ExternalLink,
  Sparkles,
  AlertTriangle,
  Users,
  ListChecks,
  Flag,
  CheckCheck,
  Pin,
  StickyNote,
  Download,
  MapPin,
  Calendar,
  BookOpen,
  Target,
  MessageSquare,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AssessmentPanel({ alert }: { alert: Alert }) {
  const { setStatus, togglePin, toggleFlag, setNotes } = useDashboard();
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesDraft, setNotesDraft] = useState(alert.notes ?? "");

  useEffect(() => {
    setNotesDraft(alert.notes ?? "");
    setNotesOpen(false);
  }, [alert.id, alert.notes]);

  const exportSummary = () => {
    const lines = [
      `# ${alert.title}`,
      ``,
      `**Source:** ${alert.sourceName} · ${formatDateLong(alert.publicationDate)}`,
      `**Country/Region:** ${alert.country} — ${alert.region}`,
      `**Category:** ${alert.category}`,
      `**Impact:** ${alert.impactLevel}    **AI Confidence:** ${alert.confidence}`,
      ``,
      `## Executive Key Message`,
      alert.executiveMessage,
      ``,
      `## AI Summary`,
      ...alert.summary.map((s) => `- ${s}`),
      ``,
      `## Possible Impact on Siemens Healthineers`,
      ...(alert.noConnection
        ? ["No meaningful connection could be established using publicly available information."]
        : alert.impactAreas.map((i) => `- **${i.area}** (${i.evidence}) — ${i.note}`)),
      ``,
      `## AI Reasoning`,
      ...alert.reasoning.map((r) => `- ${r}`),
      ``,
      `## Suggested Internal Stakeholders`,
      ...alert.stakeholders.map((s) => `- ${s}`),
      ``,
      `## Recommended Actions`,
      ...alert.recommendedActions.map((a) => `- ${a}`),
      ``,
      `---`,
      `This AI-generated assessment is intended to support analysis only. Always consult the original source before making business decisions.`,
    ].join("\n");
    const blob = new Blob([lines], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${alert.id}-assessment.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Assessment exported", description: "Markdown file downloaded." });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border">
        <div className="px-8 py-5">
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Business Impact Assessment
                </span>
                <span className="text-xs text-muted-foreground">·</span>
                <StatusBadge status={alert.status} />
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">ID {alert.id.toUpperCase()}</span>
              </div>
              <h1 className="text-xl font-semibold leading-tight tracking-tight" data-testid="text-alert-title">
                {alert.title}
              </h1>
              <div className="mt-3 flex items-center gap-4 flex-wrap text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {alert.country} · {alert.region}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" /> {formatDateLong(alert.publicationDate)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="size-3.5" /> {alert.category}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <ImpactBadge level={alert.impactLevel} size="md" />
              <ConfidenceMeter value={alert.confidence} />
            </div>
          </div>

          {/* Analyst actions */}
          <div className="mt-5 flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant={alert.flagged ? "default" : "outline"}
              onClick={() => toggleFlag(alert.id)}
              data-testid="button-flag"
            >
              <Flag className={cn("size-3.5 mr-1.5", alert.flagged && "fill-current")} />
              {alert.flagged ? "Flagged" : "Flag for review"}
            </Button>
            <Button
              size="sm"
              variant={alert.status === "Reviewed" ? "default" : "outline"}
              onClick={() =>
                setStatus(alert.id, alert.status === "Reviewed" ? "Under Review" : "Reviewed")
              }
              data-testid="button-mark-reviewed"
            >
              <CheckCheck className="size-3.5 mr-1.5" />
              {alert.status === "Reviewed" ? "Reviewed" : "Mark reviewed"}
            </Button>
            <Button
              size="sm"
              variant={alert.pinned ? "default" : "outline"}
              onClick={() => togglePin(alert.id)}
              data-testid="button-pin"
            >
              <Pin className={cn("size-3.5 mr-1.5", alert.pinned && "fill-current")} />
              {alert.pinned ? "Pinned" : "Pin"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setNotesOpen((v) => !v)}
              data-testid="button-notes"
            >
              <StickyNote className="size-3.5 mr-1.5" />
              {notesOpen ? "Hide notes" : alert.notes ? "Edit notes" : "Add notes"}
            </Button>
            <Button size="sm" variant="outline" onClick={exportSummary} data-testid="button-export">
              <Download className="size-3.5 mr-1.5" />
              Export
            </Button>
          </div>

          {notesOpen && (
            <div className="mt-4 rounded-lg border border-border bg-card p-3">
              <Textarea
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add analyst notes…"
                className="min-h-[80px] resize-none border-0 focus-visible:ring-0 shadow-none bg-transparent p-0"
                data-testid="input-notes"
              />
              <div className="flex justify-end gap-2 mt-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setNotesDraft(alert.notes ?? "");
                    setNotesOpen(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    setNotes(alert.id, notesDraft);
                    setNotesOpen(false);
                    toast({ title: "Notes saved" });
                  }}
                  data-testid="button-save-notes"
                >
                  Save
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-6 space-y-6 pb-16">
        {/* 1. Original Source */}
        <Section
          icon={<BookOpen className="size-4" />}
          title="Original source"
          badge="1"
        >
          <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-4">
            <SourceLogo name={alert.sourceName} size={44} />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-sm">{alert.sourceName}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Published {formatDateLong(alert.publicationDate)}
              </div>
            </div>
            <Button asChild size="sm">
              <a
                href={alert.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-open-source"
              >
                Open original source
                <ExternalLink className="size-3.5 ml-1.5" />
              </a>
            </Button>
          </div>
          <div className="mt-3 flex gap-2 items-start rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
            <Info className="size-3.5 mt-0.5 shrink-0 text-primary" />
            <p>
              This AI-generated assessment is intended to support analysis only. Always consult the original source before making business decisions.
            </p>
          </div>
        </Section>

        {/* 2. AI Summary */}
        <Section icon={<Sparkles className="size-4" />} title="AI summary" badge="2">
          <ul className="space-y-2">
            {alert.summary.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-2 size-1 rounded-full bg-primary shrink-0" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* 3. Executive Key Message — pulled up for scannability */}
        <Section icon={<MessageSquare className="size-4" />} title="Executive key message" badge="3">
          <div className="rounded-xl border-l-4 border-primary bg-primary/5 p-4">
            <p className="text-sm leading-relaxed font-medium">{alert.executiveMessage}</p>
          </div>
        </Section>

        {/* 4. Possible Impact */}
        <Section
          icon={<Target className="size-4" />}
          title="Possible impact on Siemens Healthineers"
          badge="4"
        >
          {alert.noConnection ? (
            <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4 flex gap-3">
              <AlertTriangle className="size-4 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-sm">
                No meaningful connection could be established using publicly available information.
              </p>
            </div>
          ) : (
            <div className="grid gap-2">
              {alert.impactAreas.map((area, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-card p-3 flex items-start gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-medium text-sm">{area.area}</span>
                      <EvidenceChip type={area.evidence} />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{area.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* 5. AI Reasoning */}
        <Section icon={<Sparkles className="size-4" />} title="AI reasoning" badge="5">
          <ul className="space-y-2">
            {alert.reasoning.map((r, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                <span className="text-xs font-mono text-primary/60 mt-0.5 shrink-0 tabular-nums w-4">
                  {i + 1}.
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* 6. Impact Level + 7. Confidence side-by-side */}
        <div className="grid md:grid-cols-2 gap-4">
          <Section
            icon={<AlertTriangle className="size-4" />}
            title="Business impact level"
            badge="6"
            compact
          >
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2">
                <ImpactBadge level={alert.impactLevel} size="md" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {alert.impactRationale}
              </p>
            </div>
          </Section>

          <Section
            icon={<Sparkles className="size-4" />}
            title="AI confidence"
            badge="7"
            compact
          >
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2">
                <ConfidenceMeter value={alert.confidence} />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {alert.confidenceRationale}
              </p>
            </div>
          </Section>
        </div>

        {/* 8. Stakeholders */}
        <Section icon={<Users className="size-4" />} title="Suggested internal stakeholders" badge="8">
          <div className="flex flex-wrap gap-2">
            {alert.stakeholders.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium"
              >
                <span className="size-1.5 rounded-full bg-primary" />
                {s}
              </span>
            ))}
          </div>
        </Section>

        {/* 9. Recommended Actions */}
        <Section icon={<ListChecks className="size-4" />} title="Recommended actions" badge="9">
          <ol className="space-y-2">
            {alert.recommendedActions.map((a, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-3"
              >
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary text-xs font-semibold tabular-nums">
                  {i + 1}
                </span>
                <span className="text-sm">{a}</span>
              </li>
            ))}
          </ol>
        </Section>
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  badge,
  compact,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  badge: string;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("space-y-3", compact && "space-y-2")}>
      <div className="flex items-center gap-2">
        <span className="inline-flex size-5 items-center justify-center rounded-md bg-muted text-muted-foreground text-[11px] font-semibold tabular-nums">
          {badge}
        </span>
        <div className="inline-flex items-center gap-1.5 text-primary">{icon}</div>
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}
