import { useCallback, useEffect, useRef, useState } from "react";
import { AboutPage } from "./components/AboutPage";
import { Footer } from "./components/Footer";
import { HistoryPage } from "./components/HistoryPage";
import { Navbar } from "./components/Navbar";
import { SafetyTipsPage } from "./components/SafetyTipsPage";
import { ScannerPage } from "./components/ScannerPage";
import {
  loadScanHistory,
  makeInputPreview,
  saveScanHistory,
} from "./lib/storage";
import type {
  InputChannel,
  PageRoute,
  ScanHistoryEntry,
  ScanResult,
} from "./types/scan";

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace("#", "").trim().toLowerCase();
  if (hash === "tips" || hash === "history" || hash === "about" || hash === "scanner") {
    return hash;
  }
  return "scanner";
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => parseHashRoute());
  const [inputText, setInputText] = useState("");
  const [inputChannel, setInputChannel] = useState<InputChannel>("auto");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ScanHistoryEntry[]>(() => loadScanHistory());

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(parseHashRoute());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    if (window.location.hash !== `#${route}`) {
      window.history.pushState(null, "", `#${route}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const focusScanner = useCallback(() => {
    navigate("scanner");
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 120);
  }, [navigate]);

  const handleScan = useCallback(
    async (overrideText?: string, overrideChannel?: InputChannel) => {
      const textToScan = (overrideText ?? inputText).trim();
      const channelToUse = overrideChannel ?? inputChannel;

      if (textToScan.length < 3) {
        setError("Please paste at least 3 characters of an SMS, email, or URL before scanning.");
        setResult(null);
        return;
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError(null);
      setResult(null);

      try {
        const response = await fetch("/api/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: textToScan,
            inputType: channelToUse,
          }),
          signal: controller.signal,
        });

        let payload: unknown = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (!response.ok) {
          const message =
            payload &&
            typeof payload === "object" &&
            "error" in payload &&
            typeof (payload as { error: unknown }).error === "string"
              ? (payload as { error: string }).error
              : `Scan failed with status ${response.status}. Please try again.`;
          setError(message);
          return;
        }

        const scanData = payload as ScanResult;
        setResult(scanData);

        const newEntry: ScanHistoryEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          inputPreview: makeInputPreview(textToScan),
          fullInput: textToScan,
          inputChannel: channelToUse,
          result: scanData,
        };

        setHistory((prev) => {
          const updated = [newEntry, ...prev].slice(0, 50);
          saveScanHistory(updated);
          return updated;
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(
          "Could not reach the ScamShield analysis server. Please check your connection and try again."
        );
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
        }
      }
    },
    [inputText, inputChannel]
  );

  const handleReset = useCallback(() => {
    abortControllerRef.current?.abort();
    setInputText("");
    setResult(null);
    setError(null);
    setIsLoading(false);
    textareaRef.current?.focus();
  }, []);

  const handleSelectHistoryEntry = useCallback(
    (entry: ScanHistoryEntry) => {
      abortControllerRef.current?.abort();
      setInputText(entry.fullInput);
      setInputChannel(entry.inputChannel);
      setResult(entry.result);
      setError(null);
      setIsLoading(false);
      navigate("scanner");
    },
    [navigate]
  );

  const handleDeleteHistoryEntry = useCallback((id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveScanHistory(updated);
      return updated;
    });
  }, []);

  const handleClearAllHistory = useCallback(() => {
    setHistory([]);
    saveScanHistory([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faff] scamshield-grid-bg text-slate-900">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        onFocusScanner={focusScanner}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {activeRoute === "scanner" && (
          <ScannerPage
            inputText={inputText}
            onInputChange={setInputText}
            inputChannel={inputChannel}
            onChannelChange={setInputChannel}
            result={result}
            isLoading={isLoading}
            error={error}
            onScan={handleScan}
            onReset={handleReset}
            history={history}
            onSelectHistoryEntry={handleSelectHistoryEntry}
            onNavigate={navigate}
            textareaRef={textareaRef}
          />
        )}

        {activeRoute === "tips" && <SafetyTipsPage />}

        {activeRoute === "history" && (
          <HistoryPage
            history={history}
            onOpenEntry={handleSelectHistoryEntry}
            onDeleteEntry={handleDeleteHistoryEntry}
            onClearAll={handleClearAllHistory}
            onGoToScanner={focusScanner}
          />
        )}

        {activeRoute === "about" && <AboutPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
