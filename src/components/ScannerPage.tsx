import React from "react";
import { ArrowRight, Loader2, ScanSearch, Trash2 } from "lucide-react";
import { DEMO_SAMPLES } from "../data/samplesAndTips";
import { formatShortTimestamp } from "../lib/storage";
import type {
  InputChannel,
  PageRoute,
  ScanHistoryEntry,
  ScanResult,
} from "../types/scan";
import { RiskResultPanel } from "./RiskResultPanel";

interface ScannerPageProps {
  inputText: string;
  onInputChange: (value: string) => void;
  inputChannel: InputChannel;
  onChannelChange: (channel: InputChannel) => void;
  result: ScanResult | null;
  isLoading: boolean;
  error: string | null;
  onScan: (overrideText?: string, overrideChannel?: InputChannel) => void;
  onReset: () => void;
  history: ScanHistoryEntry[];
  onSelectHistoryEntry: (entry: ScanHistoryEntry) => void;
  onNavigate: (route: PageRoute) => void;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
}

const CHANNEL_OPTIONS: { id: InputChannel; label: string }[] = [
  { id: "auto", label: "Auto-detect" },
  { id: "sms", label: "SMS" },
  { id: "email", label: "Email" },
  { id: "url", label: "URL" },
];

const VERDICT_LABEL_COLOR = {
  Safe: "text-emerald-700",
  Suspicious: "text-amber-700",
  "High Risk": "text-red-700",
};

export const ScannerPage: React.FC<ScannerPageProps> = ({
  inputText,
  onInputChange,
  inputChannel,
  onChannelChange,
  result,
  isLoading,
  error,
  onScan,
  onReset,
  history,
  onSelectHistoryEntry,
  onNavigate,
  textareaRef,
}) => {
  const maxChars = 5000;
  const charCount = inputText.length;

  const totalScans = history.length;
  const safeCount = history.filter((item) => item.result.verdict === "Safe").length;
  const suspiciousCount = history.filter((item) => item.result.verdict === "Suspicious").length;
  const highRiskCount = history.filter((item) => item.result.verdict === "High Risk").length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!isLoading) {
        onScan();
      }
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Title Block */}
      <section className="pt-8 pb-2">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-[clamp(2.25rem,4vw,3.25rem)] font-bold tracking-tight text-slate-950 leading-[1.1]">
            ScamShield{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-700 bg-clip-text text-transparent">
              Detect the Scam Before It Traps You
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Paste any suspicious SMS message, email, or website URL to check for fraud patterns, understand the warning signs, and get practical next steps in seconds.
          </p>
        </div>
      </section>

      {/* Main 2-Column Interactive Scanner Workspace */}
      <section
        aria-label="Message and URL scanner"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Input Composer (Left 7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label
              htmlFor="scamshield-input"
              className="text-sm font-semibold text-slate-900"
            >
              Suspicious message, email, or URL
            </label>

            {/* Interactive Segmented Content Type Selector */}
            <div
              role="group"
              aria-label="Content type"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
            >
              {CHANNEL_OPTIONS.map((option) => {
                const active = inputChannel === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChannelChange(option.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-white text-indigo-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-2">
            <textarea
              ref={textareaRef}
              id="scamshield-input"
              value={inputText}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={maxChars}
              rows={9}
              placeholder="Paste a suspicious text message, email body, or website URL here (for example: http://bank-verify-login.xyz)..."
              className="w-full flex-1 min-h-[220px] resize-y rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 leading-relaxed focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
            />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Press Ctrl + Enter to scan</span>
              <span className="font-mono tabular-nums">
                {charCount.toLocaleString()} / {maxChars.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onScan()}
                disabled={isLoading || inputText.trim().length === 0}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-700 hover:from-blue-700 hover:to-violet-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <ScanSearch className="w-4 h-4" aria-hidden="true" />
                    Scan
                  </>
                )}
              </button>

              {(inputText.length > 0 || result || error) && (
                <button
                  type="button"
                  onClick={onReset}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Demo Sample Loaders */}
          <div className="border-t border-slate-100 pt-4 space-y-2.5">
            <p className="text-xs font-medium text-slate-500">
              Try a working demo example
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DEMO_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    onInputChange(sample.content);
                    onChannelChange(sample.channel);
                    onScan(sample.content, sample.channel);
                  }}
                  className="text-left p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-300 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {sample.label}
                    </span>
                    <span className="text-xs text-indigo-700 font-medium uppercase">
                      {sample.channel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 line-clamp-1">
                    {sample.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Panel (Right 5 cols) */}
        <div className="lg:col-span-5">
          <RiskResultPanel
            result={result}
            isLoading={isLoading}
            error={error}
            onRetry={() => onScan()}
            onReset={onReset}
          />
        </div>
      </section>

      {/* Compact Local Session Overview Strip */}
      <section
        aria-label="Your scan summary"
        className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
      >
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-slate-500">Total scans</p>
          <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
            {totalScans}
          </p>
        </div>
        <div className="p-5 space-y-1 border-l border-slate-200 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Safe verdicts</p>
          <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
            {safeCount}
          </p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-slate-500">Suspicious verdicts</p>
          <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums">
            {suspiciousCount}
          </p>
        </div>
        <div className="p-5 space-y-1 border-l border-slate-200 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">High Risk verdicts</p>
          <p className="font-mono text-2xl font-semibold text-red-700 tabular-nums">
            {highRiskCount}
          </p>
        </div>
      </section>

      {/* Recent Scans Preview */}
      {history.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent scans</h2>
            <button
              type="button"
              onClick={() => onNavigate("history")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all history
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
            {history.slice(0, 4).map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectHistoryEntry(entry)}
                className="w-full px-5 py-3.5 text-left hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {entry.inputPreview}
                  </p>
                  <p className="text-xs text-slate-500">
                    {entry.result.threatCategory}
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                    {entry.result.detectedType}
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                    {formatShortTimestamp(entry.result.analyzedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span
                    className={`text-sm font-semibold ${VERDICT_LABEL_COLOR[entry.result.verdict]}`}
                  >
                    {entry.result.verdict}
                  </span>
                  <span className="font-mono text-xs text-slate-600 tabular-nums w-12 text-right">
                    {entry.result.riskScore}/100
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
