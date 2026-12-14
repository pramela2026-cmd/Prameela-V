import React, { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Link2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { HERO_SHIELD_IMAGE } from "../data/samplesAndTips";
import { formatShortTimestamp } from "../lib/storage";
import type { PatternSeverity, RiskVerdict, ScanResult } from "../types/scan";

interface RiskResultPanelProps {
  result: ScanResult | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onReset: () => void;
}

const VERDICT_STYLES: Record<
  RiskVerdict,
  {
    container: string;
    labelText: string;
    scoreColor: string;
    meterFill: string;
    icon: React.ReactNode;
    headline: string;
  }
> = {
  Safe: {
    container: "bg-emerald-50 border-emerald-200",
    labelText: "text-emerald-800",
    scoreColor: "text-emerald-700",
    meterFill: "bg-emerald-600",
    icon: <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden="true" />,
    headline: "No strong scam indicators found",
  },
  Suspicious: {
    container: "bg-amber-50 border-amber-200",
    labelText: "text-amber-900",
    scoreColor: "text-amber-700",
    meterFill: "bg-amber-500",
    icon: <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" aria-hidden="true" />,
    headline: "Proceed with caution before acting",
  },
  "High Risk": {
    container: "bg-red-50 border-red-200",
    labelText: "text-red-900",
    scoreColor: "text-red-700",
    meterFill: "bg-red-600",
    icon: <ShieldAlert className="w-6 h-6 text-red-600 shrink-0" aria-hidden="true" />,
    headline: "Strong indicators of a likely scam",
  },
};

function severityTextClass(severity: PatternSeverity): string {
  switch (severity) {
    case "High":
      return "text-red-700";
    case "Medium":
      return "text-amber-700";
    default:
      return "text-blue-700";
  }
}

export const RiskResultPanel: React.FC<RiskResultPanelProps> = ({
  result,
  isLoading,
  error,
  onRetry,
  onReset,
}) => {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyReport = async () => {
    if (!result) return;
    const lines = [
      `ScamShield Analysis Report`,
      `Verdict: ${result.verdict} (${result.riskScore}/100 Risk Score)`,
      `Category: ${result.threatCategory} · Type: ${result.detectedType}`,
      `Analyzed: ${formatShortTimestamp(result.analyzedAt)}`,
      ``,
      `Summary: ${result.summary}`,
      `Recommended Action: ${result.recommendedAction}`,
    ];
    if (result.suspiciousPatterns.length > 0) {
      lines.push(``, `Why this may be fraudulent:`);
      for (const p of result.suspiciousPatterns) {
        lines.push(`- ${p.title} (${p.severity}): ${p.explanation}`);
      }
    }
    if (result.safetyTips.length > 0) {
      lines.push(``, `Safety Tips:`);
      for (const tip of result.safetyTips) {
        lines.push(`- ${tip}`);
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="h-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-2 flex-1">
              <p className="text-sm font-semibold text-indigo-700">
                Inspecting message patterns and links...
              </p>
              <p className="text-xs text-slate-500">
                Evaluating urgency cues, sender impersonation, and URL structure securely on the server.
              </p>
            </div>
          </div>
          <div className="relative h-1.5 w-full bg-indigo-100 rounded-full overflow-hidden">
            <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-blue-600 to-violet-700 rounded-full scan-shimmer" />
          </div>
        </div>

        <div className="space-y-4 flex-1 animate-pulse">
          <div className="h-24 rounded-lg bg-slate-100" />
          <div className="space-y-2.5">
            <div className="h-4 w-2/5 rounded bg-slate-100" />
            <div className="h-3.5 w-full rounded bg-slate-100" />
            <div className="h-3.5 w-5/6 rounded bg-slate-100" />
          </div>
          <div className="space-y-2.5 pt-2">
            <div className="h-4 w-1/3 rounded bg-slate-100" />
            <div className="h-14 w-full rounded-lg bg-slate-100" />
            <div className="h-14 w-full rounded-lg bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div
        role="alert"
        className="h-full bg-white border border-red-200 rounded-xl p-6 flex flex-col justify-center gap-5"
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-slate-900">
              Analysis could not be completed
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{error}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear Input
          </button>
        </div>
      </div>
    );
  }

  // Empty State (before first scan)
  if (!result) {
    return (
      <div className="h-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 border border-slate-200/70">
          {!imageError ? (
            <img
              src={HERO_SHIELD_IMAGE}
              alt="Frosted blue and indigo architectural shield emblem"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-indigo-700">
              <ShieldCheck className="w-12 h-12" aria-hidden="true" />
              <span className="text-sm font-semibold">ScamShield Analysis</span>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-slate-900">
              Ready to inspect suspicious content
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Paste a text message, email body, or website address on the left, or pick a demo sample to see a live report.
            </p>
          </div>

          <div className="divide-y divide-slate-100 border-t border-slate-100">
            <div className="py-3 flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-slate-900">Risk verdict</span>
              <span className="text-xs text-slate-500 text-right">Safe, Suspicious, or High Risk</span>
            </div>
            <div className="py-3 flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-slate-900">Pattern breakdown</span>
              <span className="text-xs text-slate-500 text-right">Quoted clues and plain-English reasons</span>
            </div>
            <div className="py-3 flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-slate-900">Static URL checks</span>
              <span className="text-xs text-slate-500 text-right">Inspected without visiting risky sites</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Populated Analysis Report
  const style = VERDICT_STYLES[result.verdict];

  return (
    <div className="h-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-6">
      {/* Verdict Header Banner */}
      <div className={`rounded-lg border p-5 space-y-4 ${style.container}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {style.icon}
            <div className="space-y-0.5">
              <p className={`text-xl font-bold tracking-tight ${style.labelText}`}>
                {result.verdict}
              </p>
              <p className="text-sm font-medium text-slate-700">{style.headline}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className={`font-mono text-2xl font-semibold tabular-nums leading-none ${style.scoreColor}`}>
              {result.riskScore}
              <span className="text-sm font-normal text-slate-500">/100</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">Risk score</p>
          </div>
        </div>

        {/* Risk Meter */}
        <div className="space-y-1.5">
          <div
            className="h-2 w-full bg-white/80 rounded-full overflow-hidden border border-slate-200/70"
            role="progressbar"
            aria-valuenow={result.riskScore}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Risk score ${result.riskScore} out of 100`}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${style.meterFill}`}
              style={{ width: `${Math.max(4, result.riskScore)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{result.threatCategory}</span>
            <span>
              {result.detectedType}
              <span className="mx-1.5 text-slate-400" aria-hidden="true">·</span>
              {formatShortTimestamp(result.analyzedAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Summary & Recommended Action */}
      <div className="space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>
        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-semibold text-indigo-700 mb-1">Recommended next step</p>
          <p className="text-sm font-medium text-slate-900">{result.recommendedAction}</p>
        </div>
      </div>

      {/* Why it may be fraudulent */}
      <div className="space-y-3 border-t border-slate-100 pt-5">
        <h3 className="text-sm font-semibold text-slate-900">
          Why this message was flagged
        </h3>
        {result.suspiciousPatterns.length === 0 ? (
          <p className="text-sm text-slate-600">
            No deceptive wording, artificial urgency, or impersonation patterns were detected in this message.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {result.suspiciousPatterns.map((pattern, index) => (
              <li key={`${pattern.title}-${index}`} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-900">{pattern.title}</span>
                  <span className={`text-xs font-medium shrink-0 ${severityTextClass(pattern.severity)}`}>
                    {pattern.severity} concern
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{pattern.explanation}</p>
                {pattern.evidence && (
                  <p className="text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200/70 rounded px-2.5 py-1.5 break-words">
                    “{pattern.evidence}”
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* URL Indicators (if any) */}
      {result.urlIndicators.length > 0 && (
        <div className="space-y-2.5 border-t border-slate-100 pt-5">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <Link2 className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <span>Link inspection findings</span>
          </h3>
          <ul className="space-y-2">
            {result.urlIndicators.map((indicator, idx) => (
              <li
                key={`${indicator.url}-${idx}`}
                className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs text-slate-800 break-all">
                    {indicator.url}
                  </span>
                  <span className={`text-xs font-medium shrink-0 ${severityTextClass(indicator.risk)}`}>
                    {indicator.risk}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{indicator.issue}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tailored Safety Tips */}
      <div className="space-y-2.5 border-t border-slate-100 pt-5">
        <h3 className="text-sm font-semibold text-slate-900">Safety tips</h3>
        <ul className="space-y-2">
          {result.safetyTips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
              <span className="font-mono text-xs font-semibold text-indigo-600 mt-0.5 tabular-nums shrink-0">
                0{idx + 1}.
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Report Actions */}
      <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyReport}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Copied Report
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Copy Report
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Scan Another
        </button>
      </div>
    </div>
  );
};
