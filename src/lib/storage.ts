import type { ScanHistoryEntry } from "../types/scan";

const HISTORY_KEY = "scamshield_history_v1";
const CHECKLIST_KEY = "scamshield_checklist_v1";
const MAX_HISTORY_ITEMS = 50;

export function loadScanHistory(): ScanHistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function saveScanHistory(entries: ScanHistoryEntry[]): void {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function loadChecklistState(): string[] {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function saveChecklistState(checkedIds: string[]): void {
  try {
    window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedIds));
  } catch {
    // Ignore storage errors gracefully
  }
}

function escapeCsvCell(value: string): string {
  const stringValue = String(value ?? "");
  // Prevent CSV formula injection when opened in spreadsheet software
  const safeValue = /^[=+\-@\t\r]/.test(stringValue) ? `'${stringValue}` : stringValue;
  return `"${safeValue.replace(/"/g, '""')}"`;
}

export function exportHistoryToCsv(entries: ScanHistoryEntry[]): void {
  const headers = [
    "Analyzed At",
    "Verdict",
    "Risk Score",
    "Detected Type",
    "Threat Category",
    "Summary",
    "Input Preview",
  ];
  const rows = entries.map((entry) => [
    entry.result.analyzedAt,
    entry.result.verdict,
    String(entry.result.riskScore),
    entry.result.detectedType,
    entry.result.threatCategory,
    entry.result.summary,
    entry.inputPreview,
  ]);
  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `scamshield-history-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatShortTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function makeInputPreview(content: string, maxLength = 96): string {
  const normalized = content.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength).trim()}…`;
}
