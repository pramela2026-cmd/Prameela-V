import React, { useState } from "react";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { ABOUT_WORKSPACE_IMAGE, PROJECT_SPECS } from "../data/samplesAndTips";

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Submit suspicious content",
    description:
      "Paste any SMS message, email text, or web address into the scanner without clicking unsafe links.",
  },
  {
    number: "02",
    title: "Server-side validation & static checks",
    description:
      "The backend checks input size and inspects any URL structure statically—without ever visiting risky destinations.",
  },
  {
    number: "03",
    title: "AI pattern recognition",
    description:
      "A secure server-side AI engine evaluates urgency language, impersonation cues, payment coercion, and spoofed domains.",
  },
  {
    number: "04",
    title: "Clear verdict & guidance",
    description:
      "Receive a Safe, Suspicious, or High Risk rating paired with quoted evidence and actionable safety tips.",
  },
];

export const AboutPage: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim() || !message.trim()) {
      setFormError("Please enter both your name and message before sending.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address or leave it blank.");
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="space-y-12 pt-8">
      {/* Intro Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <h1 className="text-[clamp(2rem,3.5vw,2.75rem)] font-bold tracking-tight text-slate-950 leading-[1.12]">
            About ScamShield
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            ScamShield was built to make everyday cybersecurity clear, approachable, and fast. Instead of forcing people to decode cryptic technical indicators, ScamShield translates suspicious texts, emails, and links into plain-English verdicts so you can pause, verify, and stay protected.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Designed with a clean privacy-first architecture, API credentials stay strictly on the backend server, suspicious URLs are never fetched live, and your personal scan history remains locally inside your browser.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="w-full h-full min-h-[240px] aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50">
            {!imageError ? (
              <img
                src={ABOUT_WORKSPACE_IMAGE}
                alt="Bright modern cybersecurity research workspace with blue and violet glass partitions"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-indigo-700">
                <ShieldCheck className="w-10 h-10" aria-hidden="true" />
                <span className="text-sm font-semibold">ScamShield Security Research</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How ScamShield Works */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-slate-900">
            How the analysis works
          </h2>
          <p className="text-sm text-slate-600">
            Every scan follows a four-step safeguard pipeline designed for clarity and safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
            >
              <p className="font-mono text-xs font-semibold text-indigo-600 tabular-nums">
                {step.number}.
              </p>
              <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Information & Security Safeguards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900">
            Project information
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
            {PROJECT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
              >
                <span className="text-sm font-semibold text-slate-900 shrink-0">
                  {spec.label}
                </span>
                <span className="text-sm text-slate-600 sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-indigo-700">
            <Lock className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">
              Built-in privacy & security
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900 font-semibold">Protected server calls:</strong>{" "}
              All AI requests go through the backend server route so API keys never reach the browser.
            </li>
            <li>
              <strong className="text-slate-900 font-semibold">No risky link fetching:</strong>{" "}
              Submitted URLs are examined strictly as text and structure, never opened on your behalf or by the server.
            </li>
            <li>
              <strong className="text-slate-900 font-semibold">Local scan history:</strong>{" "}
              Past reports stay inside your browser storage and can be exported or wiped whenever you choose.
            </li>
            <li>
              <strong className="text-slate-900 font-semibold">Input limits & error clarity:</strong>{" "}
              Submissions are validated on both client and server, with clear recovery prompts if a request fails.
            </li>
          </ul>
        </div>
      </section>

      {/* Feedback / Report Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            Share feedback on ScamShield
          </h2>
          <p className="text-sm text-slate-600">
            Have a suggestion or spotted a new scam pattern worth highlighting in our safety guide? Let us know below.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="text-sm font-semibold text-emerald-900">
                Thank you for your feedback!
              </p>
              <p className="text-sm text-emerald-800">
                Your note has been recorded in this demo session.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-emerald-900 underline underline-offset-2 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="fb-name" className="block text-sm font-medium text-slate-800">
                  Name
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-slate-50/50 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fb-email" className="block text-sm font-medium text-slate-800">
                  Email <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  id="fb-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-slate-50/50 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fb-message" className="block text-sm font-medium text-slate-800">
                Message
              </label>
              <textarea
                id="fb-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about a scam trend or improvement idea..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50/50 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
              />
            </div>

            {formError && (
              <p role="alert" className="text-sm text-red-700 font-medium">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-700 hover:from-blue-700 hover:to-violet-800 rounded-lg transition-colors cursor-pointer"
            >
              Send Feedback
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
