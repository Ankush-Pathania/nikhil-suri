export type ServiceId =
  | "copy-trading"
  | "usdt"
  | "content"
  | "business";

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  categoryLabel: string;
  description: string;
  prefilledMessage: string;
  /** Financial services must remain disabled/hidden in production until compliance is confirmed. */
  requiresComplianceConfirmation: boolean;
  complianceConfirmed: boolean;
}

export interface ContactChannel {
  id: "instagram" | "telegram" | "whatsapp" | "email" | "youtube";
  label: string;
  /** Keep null until the client supplies a verified handle, phone, or email. */
  destination: string | null;
  kind: "url" | "mailto" | "whatsapp" | "telegram";
}

export const CONTACT_COMPLIANCE = {
  /** Flip only after regulatory & legal eligibility has been independently verified. */
  financialEnquiriesEnabledInProduction: false,
} as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "copy-trading",
    index: "01",
    title: "COPY TRADING ENQUIRIES",
    categoryLabel: "TRADING",
    description:
      "Enquiries about Nikhil's trading approach and potential copy trading arrangements, subject to eligibility, platform availability, and applicable regulations.",
    prefilledMessage:
      "Hi Nikhil, I'd like to enquire about your trading approach and potential copy trading eligibility.",
    requiresComplianceConfirmation: true,
    complianceConfirmed: false,
  },
  {
    id: "usdt",
    index: "02",
    title: "USDT ENQUIRIES",
    categoryLabel: "DIGITAL ASSETS",
    description:
      "Business enquiries related to USDT and digital asset transactions, subject to applicable laws, verification, and compliance requirements.",
    prefilledMessage:
      "Hi Nikhil, I'd like to discuss a USDT / digital asset business enquiry.",
    requiresComplianceConfirmation: true,
    complianceConfirmed: false,
  },
  {
    id: "content",
    index: "03",
    title: "CONTENT COLLABORATIONS",
    categoryLabel: "MEDIA",
    description:
      "Financial market content, creative partnerships, social media collaborations, and brand campaigns.",
    prefilledMessage:
      "Hi Nikhil, I'd like to discuss a potential content collaboration.",
    requiresComplianceConfirmation: false,
    complianceConfirmed: true,
  },
  {
    id: "business",
    index: "04",
    title: "BUSINESS OPPORTUNITIES",
    categoryLabel: "VENTURES",
    description:
      "Entrepreneurship, fashion, creative ventures, and potential business partnerships.",
    prefilledMessage:
      "Hi Nikhil, I'd like to discuss a business or brand partnership opportunity.",
    requiresComplianceConfirmation: false,
    complianceConfirmed: true,
  },
] as const;

/**
 * Centralized contact & social channel configuration.
 * Replace `destination: null` with verified handles/addresses once delivered by client.
 */
export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  { id: "instagram", label: "INSTAGRAM", destination: null, kind: "url" },
  { id: "telegram", label: "TELEGRAM", destination: null, kind: "telegram" },
  { id: "whatsapp", label: "WHATSAPP", destination: null, kind: "whatsapp" },
  { id: "email", label: "EMAIL", destination: null, kind: "mailto" },
  { id: "youtube", label: "YOUTUBE", destination: null, kind: "url" },
] as const;

/**
 * Builds a safe prefilled enquiry destination from the first verified contact channel.
 * Returns null if no contact channels have been configured yet.
 */
export function buildEnquiryHref(service: ServiceItem): string | null {
  if (service.requiresComplianceConfirmation && !service.complianceConfirmed) {
    return null;
  }

  const preferredOrder: ContactChannel["id"][] = [
    "email",
    "whatsapp",
    "telegram",
    "instagram",
  ];

  for (const id of preferredOrder) {
    const channel = CONTACT_CHANNELS.find((c) => c.id === id && c.destination);
    if (!channel || !channel.destination) continue;

    const encoded = encodeURIComponent(service.prefilledMessage);
    if (channel.kind === "mailto") {
      const subject = encodeURIComponent(`Enquiry — ${service.title}`);
      return `mailto:${channel.destination}?subject=${subject}&body=${encoded}`;
    }
    if (channel.kind === "whatsapp") {
      const digits = channel.destination.replace(/[^\d]/g, "");
      return `https://wa.me/${digits}?text=${encoded}`;
    }
    if (channel.kind === "telegram") {
      const handle = channel.destination.replace(/^@/, "");
      return `https://t.me/${handle}?text=${encoded}`;
    }
    return channel.destination;
  }

  return null;
}

export function buildSocialHref(channel: ContactChannel): string | null {
  if (!channel.destination) return null;
  if (channel.kind === "mailto") return `mailto:${channel.destination}`;
  if (channel.kind === "whatsapp") {
    return `https://wa.me/${channel.destination.replace(/[^\d]/g, "")}`;
  }
  if (channel.kind === "telegram") {
    return `https://t.me/${channel.destination.replace(/^@/, "")}`;
  }
  return channel.destination;
}

export const FOOTER_COPY = {
  availabilityLabel: "BUSINESS ENQUIRIES",
  editorialMessage:
    "Open to conversations, collaborations and new opportunities.",
  brandLine1: "GANGSTA TRADING",
  brandLine2: "BUILT BEYOND THE CHARTS.",
  disclosure:
    "Trading and digital assets involve significant financial risk. Past performance does not guarantee future results. Content on this website is for informational purposes only and does not constitute investment advice. Financial services are subject to applicable laws and eligibility requirements.",
} as const;
