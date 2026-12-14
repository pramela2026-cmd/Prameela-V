import type { DemoSample } from "../types/scan";

export const HERO_SHIELD_IMAGE = "/src/assets/images/hero_shield_banner_1797266415733.jpg";
export const SAFETY_GUIDE_IMAGE = "/src/assets/images/safety_guide_visual_1797266416079.jpg";
export const ABOUT_WORKSPACE_IMAGE = "/src/assets/images/about_security_workspace_1797266416486.jpg";

export const DEMO_SAMPLES: DemoSample[] = [
  {
    id: "bank-sms",
    label: "Bank Alert SMS",
    channel: "sms",
    summary: "Urgent account suspension text with a lookalike link.",
    content:
      "CHASE ALERT: Your debit card has been temporarily frozen due to suspicious activity of $842.19. Verify your identity within 2 hours to avoid permanent closure: http://chase-secure-verify.xyz/login?ref=9482",
  },
  {
    id: "prize-email",
    label: "Prize Email",
    channel: "email",
    summary: "Unsolicited reward claim asking for processing fee details.",
    content:
      "Subject: Final Notice - Claim Your $2,500 Loyalty Reward!\n\nDear Valued Customer,\nCongratulations! Your email address was selected to receive a $2,500 bonus gift card. To release your payout immediately, reply with your full name, phone number, home address, and a $15 verification fee via prepaid card before midnight today.\n\nRewards Processing Department",
  },
  {
    id: "fake-url",
    label: "Lookalike URL",
    channel: "url",
    summary: "Suspicious login link using brand spoofing and extra subdomains.",
    content: "https://paypal.com.account-security-check.support/signin/confirm-password",
  },
  {
    id: "safe-sms",
    label: "Safe Reminder",
    channel: "sms",
    summary: "Routine appointment reminder without links or urgent payment requests.",
    content:
      "Hi Alex, this is a friendly reminder of your dental checkup with Oakwood Dental Clinic tomorrow, Tuesday at 10:30 AM. Please call our front desk at (555) 234-8910 if you need to reschedule. No action is needed to confirm.",
  },
];

export interface SafetyTipGroup {
  id: string;
  channel: "sms" | "email" | "url" | "financial";
  title: string;
  subtitle: string;
  tips: {
    heading: string;
    detail: string;
  }[];
}

export const SAFETY_TIP_GROUPS: SafetyTipGroup[] = [
  {
    id: "sms-smishing",
    channel: "sms",
    title: "SMS & Text Message Safety",
    subtitle: "How to spot smishing texts disguised as banks, couriers, or government agencies.",
    tips: [
      {
        heading: "Pause on countdown deadlines",
        detail:
          "Messages claiming your account will be closed in 2 hours or a package returned tonight are engineered to rush your judgment.",
      },
      {
        heading: "Navigate manually instead of tapping links",
        detail:
          "If a bank or delivery service alerts you, open their official app directly or type the verified website address yourself.",
      },
      {
        heading: "Never share one-time passcodes",
        detail:
          "Legitimate fraud departments never ask you to read back or text a 6-digit verification code sent to your phone.",
      },
      {
        heading: "Check the sender format",
        detail:
          "Be cautious of personal mobile numbers or unfamiliar email-to-text addresses sending official company alerts.",
      },
    ],
  },
  {
    id: "email-phishing",
    channel: "email",
    title: "Email Phishing Protection",
    subtitle: "Key cues that expose fraudulent invoices, HR requests, and impersonated brands.",
    tips: [
      {
        heading: "Inspect the actual sender address",
        detail:
          "Display names are easy to forge. Expand the sender header to verify the domain after the '@' symbol matches the organization.",
      },
      {
        heading: "Watch for generic greetings paired with urgency",
        detail:
          "Phrases like 'Dear Valued Customer' followed by threats of legal action or payroll suspension are classic phishing traits.",
      },
      {
        heading: "Verify unexpected attachments",
        detail:
          "Avoid opening unsolicited HTML, ZIP, or macro-enabled documents titled 'Invoice', 'Remittance', or 'Urgent Notice'.",
      },
      {
        heading: "Confirm payment changes by phone",
        detail:
          "Before updating bank routing numbers or wiring funds requested by email, call a known contact number from your own records.",
      },
    ],
  },
  {
    id: "url-inspection",
    channel: "url",
    title: "Checking Website URLs",
    subtitle: "Simple structural checks you can perform before visiting any unfamiliar link.",
    tips: [
      {
        heading: "Read the domain from right to left",
        detail:
          "In 'paypal.com.verify-login.support', the true site is 'verify-login.support', not PayPal. The part right before the top-level ending owns the site.",
      },
      {
        heading: "Be wary of shortened URLs in unexpected messages",
        detail:
          "Short links hide the destination domain. Legitimate institutions rarely use public link shorteners for security alerts.",
      },
      {
        heading: "Look closely for character swaps",
        detail:
          "Scammers substitute letters like 'rn' for 'm', '1' for 'l', or '0' for 'o' to imitate familiar brand names.",
      },
      {
        heading: "Remember HTTPS alone does not prove trust",
        detail:
          "Phishing websites frequently display padlock icons too. Always verify the domain name itself, not just whether HTTPS is present.",
      },
    ],
  },
  {
    id: "financial-scams",
    channel: "financial",
    title: "Financial & Impersonation Scams",
    subtitle: "Protecting your money against advance-fee fraud, gift card coercion, and tech support lures.",
    tips: [
      {
        heading: "Treat gift card or crypto requests as red flags",
        detail:
          "No government office, utility company, or legitimate prize department asks for payment via prepaid cards, wire transfers, or cryptocurrency.",
      },
      {
        heading: "Question 'too good to be true' payouts",
        detail:
          "Unexpected refunds, lotteries you never entered, or guaranteed investment returns almost always require an upfront trap fee.",
      },
      {
        heading: "Keep remote access tools private",
        detail:
          "Never install screen-sharing software at the request of an unsolicited caller claiming your computer is infected.",
      },
      {
        heading: "Enable multi-factor authentication",
        detail:
          "Use an authenticator app or hardware passkey on email, banking, and shopping accounts to limit damage if a password leaks.",
      },
    ],
  },
];

export interface ComparisonRow {
  trait: string;
  legitimate: string;
  suspicious: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    trait: "Tone & Timing",
    legitimate: "Calm, informational, gives reasonable notice without panic.",
    suspicious: "Creates immediate fear ('closed in 2 hours', 'final legal notice').",
  },
  {
    trait: "Web Address",
    legitimate: "Short official domain matching the known company exactly.",
    suspicious: "Extra hyphens, lookalike words, random endings (.xyz, .support), or raw IP.",
  },
  {
    trait: "Greeting & Details",
    legitimate: "Uses your real name or non-sensitive account reference you recognize.",
    suspicious: "Generic greeting ('Dear Customer') or mismatched personal details.",
  },
  {
    trait: "Requested Action",
    legitimate: "Invites you to sign in via the official app or call the printed number.",
    suspicious: "Asks for passwords, OTP codes, gift cards, or fee transfers right away.",
  },
];

export const VERIFICATION_CHECKLIST = [
  { id: "chk-sender", label: "I checked the full sender email domain or phone number." },
  { id: "chk-urgency", label: "The message does not pressure me with an extreme deadline." },
  { id: "chk-domain", label: "I verified the real root domain before considering any link." },
  { id: "chk-secrets", label: "It does not ask for passwords, PINs, OTP codes, or gift cards." },
  { id: "chk-independent", label: "If unsure, I contacted the organization through its official app or number." },
];

export const PROJECT_SPECS = [
  { label: "Application Name", value: "ScamShield – Detect the Scam Before It Traps You" },
  { label: "Supported Inputs", value: "SMS messages, emails, website URLs, and general texts" },
  { label: "Classification Scale", value: "Safe (0–29), Suspicious (30–64), High Risk (65–100)" },
  { label: "Backend Architecture", value: "Server-side Express API proxy with strict input validation" },
  { label: "URL Inspection Method", value: "Static structural analysis only (never visits suspicious links)" },
  { label: "Privacy & History Storage", value: "Scan history stays locally in your browser via localStorage" },
];
