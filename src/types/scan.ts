export type RiskVerdict = "Safe" | "Suspicious" | "High Risk";

export type InputChannel = "auto" | "sms" | "email" | "url";

export type DetectedContentType = "SMS" | "Email" | "URL" | "Message";

export type PatternSeverity = "Low" | "Medium" | "High";

export type PageRoute = "scanner" | "tips" | "history" | "about";

export interface SuspiciousPattern {
  title: string;
  severity: PatternSeverity;
  explanation: string;
  evidence: string;
}

export interface UrlIndicator {
  url: string;
  issue: string;
  risk: PatternSeverity;
}

export interface ScanResult {
  verdict: RiskVerdict;
  riskScore: number;
  detectedType: DetectedContentType;
  threatCategory: string;
  summary: string;
  suspiciousPatterns: SuspiciousPattern[];
  urlIndicators: UrlIndicator[];
  safetyTips: string[];
  recommendedAction: string;
  analyzedAt: string;
}

export interface ScanHistoryEntry {
  id: string;
  inputPreview: string;
  fullInput: string;
  inputChannel: InputChannel;
  result: ScanResult;
}

export interface DemoSample {
  id: string;
  label: string;
  channel: InputChannel;
  summary: string;
  content: string;
}
