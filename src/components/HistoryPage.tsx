import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  Search,
  Trash2,
} from "lucide-react";
import { exportHistoryToCsv, formatShortTimestamp } from "../lib/storage";
import type { RiskVerdict, ScanHistoryEntry } from "../types/scan";

interface HistoryPageProps {
  history: ScanHistoryEntry[];
  onOpenEntry: (entry: ScanHistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onGoToScanner: () => void;
}

type VerdictFilter = "All" | RiskVerdict;
type SortKey = "newest" | "highest-risk";

const VERDICT_FILTER_OPTIONS: VerdictFilter[] = ["All", "High Risk", "Suspicious", "Safe"];

const VERDICT_TEXT_CLASS: Record<RiskVerdict, string> = {
  Safe: "text-emerald-700",
  Suspicious: "text-amber-700",
  "High Risk": "text-red-700",
};

export const HistoryPage: React.FC<HistoryPageProps> = ({
  history,
  onOpenEntry,
  onDeleteEntry,
  onClearAll,
  onGoToScanner,
}) => {
  const [filter, setFilter] = useState<VerdictFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("newest");
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = history.filter((entry) => {
      if (filter !== "All" && entry.result.verdict !== filter) {
        return false;
      }
      if (!query) return true;
      return (
        entry.fullInput.toLowerCase().includes(query) ||
        entry.result.threatCategory.toLowerCase().includes(query) ||
        entry.result.detectedType.toLowerCase().includes(query) ||
        entry.result.summary.toLowerCase().includes(query)
      );
    });

    if (sortBy === "highest-risk") {
      return [...list].sort((a, b) => b.result.riskScore - a.result.riskScore);
    }
    return [...list].sort(
      (a, b) =>
        new Date(b.result.analyzedAt).getTime() - new Date(a.result.analyzedAt).getTime()
    );
  }, [history, filter, searchQuery, sortBy]);

  return (
    <div className="space-y-8 pt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-[clamp(2rem,3.5vw,2.5rem)] font-bold tracking-tight text-slate-950">
            Scan History
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Review, search, or export previous scans saved locally in your browser.
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => exportHistoryToCsv(filteredEntries)}
              disabled={filteredEntries.length === 0}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export CSV
            </button>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Clear All
              </button>
            ) : (
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Controls Bar */}
      {history.length > 0 && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Verdict Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter history by verdict"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
          >
            {VERDICT_FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scans..."
                aria-label="Search scan history"
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSortBy((prev) => (prev === "newest" ? "highest-risk" : "newest"))
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
              {sortBy === "newest" ? "Sort: Newest" : "Sort: Highest Risk"}
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {history.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-semibold text-slate-900">
              No saved scans yet
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every SMS message, email, or URL you inspect is automatically saved right here in your browser for quick reference.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToScanner}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-700 hover:from-blue-700 hover:to-violet-800 rounded-lg transition-colors cursor-pointer"
          >
            Run Your First Scan
          </button>
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-900">
            No scans match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter("All");
              setSearchQuery("");
            }}
            className="text-sm font-medium text-indigo-700 hover:text-indigo-900 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5">Message / URL Preview</th>
                <th className="py-3 px-4 w-32">Verdict</th>
                <th className="py-3 px-4 w-24 text-right">Score</th>
                <th className="py-3 px-4 w-36">Analyzed</th>
                <th className="py-3 px-5 w-28 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-5 max-w-md">
                    <button
                      type="button"
                      onClick={() => onOpenEntry(entry)}
                      className="text-left group cursor-pointer w-full"
                    >
                      <p className="font-medium text-slate-900 group-hover:text-indigo-700 truncate">
                        {entry.inputPreview}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {entry.result.threatCategory}
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                        {entry.result.detectedType}
                      </p>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className={`font-semibold ${VERDICT_TEXT_CLASS[entry.result.verdict]}`}>
                      {entry.result.verdict}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                    {entry.result.riskScore}/100
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                    {formatShortTimestamp(entry.result.analyzedAt)}
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenEntry(entry)}
                        aria-label="Open report in scanner"
                        title="Open report"
                        className="p-2 text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label="Delete scan entry"
                        title="Delete entry"
                        className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
