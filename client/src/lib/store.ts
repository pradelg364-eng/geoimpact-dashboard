import { create } from "zustand";
import type { Alert, AlertStatus } from "./types";
import { ALERTS } from "./data";

interface FilterState {
  search: string;
  country: string | null;
  region: string | null;
  category: string | null;
  impact: string | null;
  status: string | null;
  dateRange: string | null; // "7d" | "30d" | "90d" | null
}

interface DashboardState {
  alerts: Alert[];
  selectedId: string | null;
  filters: FilterState;

  select: (id: string) => void;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;
  setStatus: (id: string, status: AlertStatus) => void;
  togglePin: (id: string) => void;
  toggleFlag: (id: string) => void;
  setNotes: (id: string, notes: string) => void;
}

const initialFilters: FilterState = {
  search: "",
  country: null,
  region: null,
  category: null,
  impact: null,
  status: null,
  dateRange: null,
};

export const useDashboard = create<DashboardState>((set) => ({
  alerts: ALERTS,
  selectedId: ALERTS[0]?.id ?? null,
  filters: initialFilters,

  select: (id) => set({ selectedId: id }),
  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),
  clearFilters: () => set({ filters: initialFilters }),
  setStatus: (id, status) =>
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              reviewedAt: status === "Reviewed" ? new Date().toISOString() : a.reviewedAt,
            }
          : a
      ),
    })),
  togglePin: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a)),
    })),
  toggleFlag: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, flagged: !a.flagged } : a)),
    })),
  setNotes: (id, notes) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, notes } : a)),
    })),
}));
