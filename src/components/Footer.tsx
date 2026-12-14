import React from "react";
import { ShieldCheck } from "lucide-react";
import type { PageRoute } from "../types/scan";

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClass =
    "text-sm text-slate-600 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer";

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
            <ShieldCheck className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <span>ScamShield</span>
          </div>
          <p className="text-xs text-slate-500 max-w-md leading-relaxed">
            Automated analysis is an educational safeguard and cannot guarantee 100% accuracy. Always verify sensitive requests directly with the official organization.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button type="button" onClick={() => onNavigate("scanner")} className={linkClass}>
            Scanner
          </button>
          <button type="button" onClick={() => onNavigate("tips")} className={linkClass}>
            Safety Tips
          </button>
          <button type="button" onClick={() => onNavigate("history")} className={linkClass}>
            History
          </button>
          <button type="button" onClick={() => onNavigate("about")} className={linkClass}>
            About Us
          </button>
        </nav>
      </div>
      <div className="border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} ScamShield. All rights reserved.</span>
          <span>API keys remain strictly server-side. Scan history is stored locally in your browser.</span>
        </div>
      </div>
    </footer>
  );
};
