import React, { useState } from "react";
import { Check, Lock, RotateCcw } from "lucide-react";
import {
  COMPARISON_ROWS,
  SAFETY_GUIDE_IMAGE,
  SAFETY_TIP_GROUPS,
  VERIFICATION_CHECKLIST,
} from "../data/samplesAndTips";
import { loadChecklistState, saveChecklistState } from "../lib/storage";

type TipFilter = "all" | "sms" | "email" | "url" | "financial";

const FILTER_OPTIONS: { id: TipFilter; label: string }[] = [
  { id: "all", label: "All Topics" },
  { id: "sms", label: "SMS" },
  { id: "email", label: "Email" },
  { id: "url", label: "URLs" },
  { id: "financial", label: "Financial" },
];

export const SafetyTipsPage: React.FC = () => {
  const [filter, setFilter] = useState<TipFilter>("all");
  const [checkedIds, setCheckedIds] = useState<string[]>(() => loadChecklistState());
  const [imageError, setImageError] = useState(false);

  const visibleGroups =
    filter === "all"
      ? SAFETY_TIP_GROUPS
      : SAFETY_TIP_GROUPS.filter((g) => g.channel === filter);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      saveChecklistState(next);
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedIds([]);
    saveChecklistState([]);
  };

  return (
    <div className="space-y-10 pt-8">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <h1 className="text-[clamp(2rem,3.5vw,2.75rem)] font-bold tracking-tight text-slate-950 leading-[1.12]">
            Practical safety tips to spot scams early
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            Most phishing messages rely on haste, surprise, or disguised web addresses. Knowing a few repeatable checks helps you verify any message before clicking a link or sharing information.
          </p>

          {/* Interactive Channel Filter */}
          <div
            role="group"
            aria-label="Filter safety tips by channel"
            className="pt-2 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="lg:col-span-5">
          <div className="w-full h-full min-h-[220px] aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50">
            {!imageError ? (
              <img
                src={SAFETY_GUIDE_IMAGE}
                alt="Envelope, blue padlock, and translucent violet lens representing message and link verification"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-indigo-700">
                <Lock className="w-10 h-10" aria-hidden="true" />
                <span className="text-sm font-semibold">Digital Safety Guide</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filtered Tip Groups */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleGroups.map((group, groupIndex) => (
          <article
            key={group.id}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium text-indigo-600 tabular-nums">
                0{groupIndex + 1}. {group.channel.toUpperCase()}
              </p>
              <h2 className="text-xl font-semibold text-slate-900">{group.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{group.subtitle}</p>
            </div>

            <dl className="divide-y divide-slate-100 border-t border-slate-100">
              {group.tips.map((tip) => (
                <div key={tip.heading} className="py-3.5 first:pt-4 last:pb-0 space-y-1">
                  <dt className="text-sm font-semibold text-slate-900">{tip.heading}</dt>
                  <dd className="text-sm text-slate-600 leading-relaxed">{tip.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      {/* Spot the Difference Table */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            Spot the difference
          </h2>
          <p className="text-sm text-slate-600">
            Compare common characteristics of genuine communications against fraudulent lures.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="py-3 px-5 text-xs font-semibold text-slate-700 w-44">
                  Signal
                </th>
                <th className="py-3 px-5 text-xs font-semibold text-emerald-800">
                  Typically safe
                </th>
                <th className="py-3 px-5 text-xs font-semibold text-red-800">
                  Potential warning sign
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.trait} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-900 align-top">
                    {row.trait}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed align-top">
                    {row.legitimate}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed align-top">
                    {row.suspicious}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Pre-Click Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-slate-900">
              Quick verification checklist
            </h2>
            <p className="text-sm text-slate-600">
              Work through these five checks before replying to an unexpected message or tapping a link.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-sm font-semibold text-indigo-700 tabular-nums">
              {checkedIds.length} / {VERIFICATION_CHECKLIST.length} checked
            </span>
            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        <ul className="divide-y divide-slate-100 border-t border-slate-100">
          {VERIFICATION_CHECKLIST.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-3.5 flex items-center gap-3 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <span
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white border-slate-300"
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                  <span
                    className={`text-sm ${
                      checked ? "text-slate-500 line-through" : "text-slate-900"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
