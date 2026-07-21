import { useMemo } from "react";
import { useDashboard } from "@/lib/store";
import { AlertRow } from "./AlertRow";
import { CATEGORIES, REGIONS } from "@/lib/data";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const ALL = "__all__";

export function AlertsFeed() {
  const { alerts, selectedId, select, filters, setFilter, clearFilters } = useDashboard();

  const countries = useMemo(
    () => Array.from(new Set(alerts.map((a) => a.country))).sort(),
    [alerts]
  );

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const now = Date.now();
    return alerts
      .filter((a) => {
        if (filters.country && a.country !== filters.country) return false;
        if (filters.region && a.region !== filters.region) return false;
        if (filters.category && a.category !== filters.category) return false;
        if (filters.impact && a.impactLevel !== filters.impact) return false;
        if (filters.status && a.status !== filters.status) return false;
        if (filters.dateRange) {
          const days = parseInt(filters.dateRange, 10);
          if (now - new Date(a.publicationDate).getTime() > days * 86400000) return false;
        }
        if (q) {
          const hay = [
            a.title,
            a.country,
            a.region,
            a.category,
            a.sourceName,
            ...a.impactAreas.map((i) => i.area),
            ...a.summary,
            ...a.stakeholders,
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime();
      });
  }, [alerts, filters]);

  const activeFilters = Object.entries(filters).filter(
    ([k, v]) => k !== "search" && v !== null && v !== ""
  ).length;

  return (
    <div className="flex flex-col h-full min-h-0 bg-sidebar">
      {/* Header + search */}
      <div className="p-4 border-b border-border shrink-0 bg-sidebar">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-semibold">Geopolitical alerts</h2>
            <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
              {filtered.length} of {alerts.length} shown
            </p>
          </div>
          {activeFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs h-7"
              data-testid="button-clear-filters"
            >
              <X className="size-3 mr-1" />
              Clear
            </Button>
          )}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search country, product, technology…"
            value={filters.search}
            onChange={(e) => setFilter("search", e.target.value)}
            className="pl-9 h-9 bg-background text-sm"
            data-testid="input-search"
          />
        </div>

        {/* Filter grid */}
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <FilterSelect
            label="Country"
            value={filters.country}
            onChange={(v) => setFilter("country", v)}
            options={countries}
          />
          <FilterSelect
            label="Region"
            value={filters.region}
            onChange={(v) => setFilter("region", v)}
            options={REGIONS as unknown as string[]}
          />
          <FilterSelect
            label="Category"
            value={filters.category}
            onChange={(v) => setFilter("category", v)}
            options={CATEGORIES as unknown as string[]}
          />
          <FilterSelect
            label="Impact"
            value={filters.impact}
            onChange={(v) => setFilter("impact", v)}
            options={["High", "Medium", "Low"]}
          />
          <FilterSelect
            label="Status"
            value={filters.status}
            onChange={(v) => setFilter("status", v)}
            options={["New", "Under Review", "Reviewed"]}
          />
          <FilterSelect
            label="Date"
            value={filters.dateRange}
            onChange={(v) => setFilter("dateRange", v)}
            options={[
              { value: "7", label: "Last 7 days" },
              { value: "14", label: "Last 14 days" },
              { value: "30", label: "Last 30 days" },
            ]}
          />
        </div>
      </div>

      {/* Alert list */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin overscroll-contain">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            <p className="mb-2">No alerts match your filters.</p>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          filtered.map((a) => (
            <AlertRow
              key={a.id}
              alert={a}
              active={a.id === selectedId}
              onSelect={() => select(a.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string | null;
  onChange: (v: string | null) => void;
  options: string[] | { value: string; label: string }[];
}) {
  const normalized = options.map((o) =>
    typeof o === "string" ? { value: o, label: o } : o
  );
  return (
    <Select
      value={value ?? ALL}
      onValueChange={(v) => onChange(v === ALL ? null : v)}
    >
      <SelectTrigger
        className={cn(
          "h-8 text-xs bg-background",
          value && "border-primary/40 text-primary font-medium"
        )}
        data-testid={`filter-${label.toLowerCase()}`}
      >
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL} className="text-xs">
          All {label.toLowerCase()}
        </SelectItem>
        {normalized.map((o) => (
          <SelectItem key={o.value} value={o.value} className="text-xs">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
