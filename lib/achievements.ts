export type AchievementCategory =
  | "Funded Account Certificates"
  | "Trading Certificates"
  | "Trade Records"
  | "Prop Firm Challenges";

export type VerificationStatus =
  | "Verified"
  | "Pending Verification"
  | "Unverified"
  | "Evaluation Breached";

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  category: AchievementCategory;
  description: string;
  imagePath: string;
  issuer: string | null;
  date: string | null;
  accountSize: string | null;
  status: string;
  verificationStatus: VerificationStatus;
  verificationUrl?: string;
  /** True until the client supplies a verified, redacted document asset. */
  isPlaceholder: boolean;
}

export interface TradingMilestoneStat {
  id: string;
  figure: string;
  label: string;
  note: string;
}

export const TRADING_MILESTONES: readonly TradingMilestoneStat[] = [
  {
    id: "reported-5k-accounts",
    figure: "12",
    label: "$5K FUNDED ACCOUNTS REPORTED",
    note: "Self-reported by client; pending supporting documentation",
  },
  {
    id: "evaluation-100k",
    figure: "$100K",
    label: "PROP FIRM EVALUATION CHALLENGE",
    note: "Evaluation breached during Phase 2 — not a funded account",
  },
  {
    id: "journey-start",
    figure: "2023",
    label: "TRADING JOURNEY STARTED",
    note: "Began exploring forex and cryptocurrency markets",
  },
] as const;

/**
 * Centralized achievement & credential dataset.
 * Replace `isPlaceholder: false` and attach confirmed issuer/date/URL metadata
 * once each redacted asset is placed in `public/images/achievements/`.
 */
export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: "funded-account-01",
    index: "01",
    title: "$5K Funded Accounts (12 Reported)",
    category: "Funded Account Certificates",
    description:
      "Nikhil reports holding 12 funded accounts of $5,000 each. Supporting account certificates and status documentation are awaiting client submission and verification.",
    imagePath: "/images/the-proof-card-b.webp",
    issuer: null,
    date: null,
    accountSize: "$5,000 (12 Reported)",
    status: "Reported — Pending Supporting Documentation",
    verificationStatus: "Pending Verification",
    isPlaceholder: false,
  },
  {
    id: "trading-certificate-01",
    index: "02",
    title: "Trading Credentials & Certificates",
    category: "Trading Certificates",
    description:
      "Formal trading program certificates and credential documentation awaiting redacted asset upload from the client.",
    imagePath: "/images/the-proof-card-c.webp",
    issuer: null,
    date: null,
    accountSize: null,
    status: "Pending Client Document Upload",
    verificationStatus: "Pending Verification",
    isPlaceholder: false,
  },
  {
    id: "trade-record-01",
    index: "03",
    title: "Redacted Trade Records",
    category: "Trade Records",
    description:
      "Historical execution logs and trade record snapshots prepared for publication once sensitive account identifiers are redacted.",
    imagePath: "/images/the-proof-card-a.webp",
    issuer: null,
    date: null,
    accountSize: null,
    status: "Pending Redaction & Verification",
    verificationStatus: "Unverified",
    isPlaceholder: false,
  },
  {
    id: "prop-firm-challenge-01",
    index: "04",
    title: "$100K Prop Firm Evaluation",
    category: "Prop Firm Challenges",
    description:
      "Attempted a $100,000 prop firm evaluation challenge; breached during Phase 2. Documented transparently as a key learning milestone rather than a funded account.",
    imagePath: "/images/the-proof-card-d.webp",
    issuer: null,
    date: null,
    accountSize: "$100,000 Evaluation",
    status: "Breached During Phase 2",
    verificationStatus: "Evaluation Breached",
    isPlaceholder: false,
  },
] as const;
