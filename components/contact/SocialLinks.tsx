"use client";

import { ArrowUpRight } from "lucide-react";
import { MagneticWrap } from "@/components/motion";
import {
  buildSocialHref,
  CONTACT_CHANNELS,
  type ContactChannel,
} from "@/lib/contact-config";

export interface SocialLinksProps {
  isDevelopment: boolean;
}

/**
 * Editorial typography-based contact & social channel links inside the red footer.
 * Hides unconfigured channels in production and marks them pending in development.
 */
export function SocialLinks({ isDevelopment }: SocialLinksProps) {
  const configured = CONTACT_CHANNELS.filter((c) => Boolean(buildSocialHref(c)));

  if (configured.length === 0) {
    if (!isDevelopment) return null;

    return (
      <div
        data-contact-animate="social-wrap"
        className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8"
      >
        {CONTACT_CHANNELS.map((channel: ContactChannel) => (
          <span
            key={channel.id}
            data-contact-animate="social-item"
            title="Contact channel URL pending client submission"
            className="inline-flex min-w-0 flex-wrap items-center gap-1 font-display text-xs font-bold uppercase tracking-[0.05em] text-black/75 min-[375px]:text-sm md:text-base"
          >
            <span>{channel.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
            <span className="border border-black/45 px-1 py-0.5 font-mono text-[8.5px] tracking-[0.08em]">
              PENDING
            </span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <nav
      aria-label="Direct contact and social channels"
      data-contact-animate="social-wrap"
      className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8"
    >
      {configured.map((channel) => {
        const href = buildSocialHref(channel)!;
        const isExternal = href.startsWith("http");

        return (
          <MagneticWrap key={channel.id} strength={5}>
            <a
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              data-contact-animate="social-item"
              className="group/soc relative inline-flex items-center gap-1.5 py-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-black focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-3 md:text-base"
            >
              <span>{channel.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-black transition-transform duration-200 ease-out group-hover/soc:scale-x-100"
              />
            </a>
          </MagneticWrap>
        );
      })}
    </nav>
  );
}
