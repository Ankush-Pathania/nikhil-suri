import { SocialLinks } from "@/components/contact/SocialLinks";
import { FOOTER_COPY } from "@/lib/contact-config";
import { BackToTopButton, CopyrightYear } from "./BackToTopButton";

const WORDMARK_TEXT = "LET'S TALK.";

export interface FooterProps {
  isDevelopment: boolean;
}

/**
 * Full-width solid primary-red Neo-Brutalist footer with progressive curtain reveal,
 * oversized condensed black typography, editorial enquiry links, and disclosure.
 */
export function Footer({ isDevelopment }: FooterProps) {
  return (
    <footer
      data-contact-animate="footer"
      className="relative w-full overflow-hidden bg-accent text-black"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pb-8 pt-12 md:gap-12 md:px-10 md:pb-10 md:pt-14 lg:px-16 lg:pt-16">
        {/* Top Row: Availability Label, Statement & Social Links */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span
              data-contact-animate="availability"
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black"
            >
              {FOOTER_COPY.availabilityLabel}
            </span>
            <p
              data-contact-animate="editorial-msg"
              className="max-w-md font-sans text-base font-medium leading-snug text-black md:text-lg"
            >
              {FOOTER_COPY.editorialMessage}
            </p>
          </div>

          <SocialLinks isDevelopment={isDevelopment} />
        </div>

        {/* Oversized Full-Width LET'S TALK. Typography */}
        <div data-footer-scroll="drift" className="w-full overflow-hidden py-1">
          <div data-footer-pointer className="w-full">
            <p aria-label={WORDMARK_TEXT} className="footer-lets-talk">
              {Array.from(WORDMARK_TEXT).map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  data-footer-letter
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Thin Black Divider + Bottom Metadata Bar */}
        <div className="space-y-6">
          <div
            aria-hidden="true"
            data-contact-animate="footer-divider"
            className="h-px w-full origin-left bg-black/45"
          />

          <div
            data-contact-animate="footer-bottom"
            className="flex flex-col items-start justify-between gap-5 font-mono text-xs uppercase tracking-[0.12em] text-black md:flex-row md:items-center"
          >
            <p className="font-semibold">
              © <CopyrightYear /> NIKHIL SURI
            </p>

            <p className="font-semibold md:text-center">
              {FOOTER_COPY.brandLine1}{" "}
              <span className="mx-1.5 hidden sm:inline" aria-hidden="true">
                {"//"}
              </span>
              <br className="sm:hidden" />
              {FOOTER_COPY.brandLine2}
            </p>

            <BackToTopButton />
          </div>

          {/* Financial Transparency Disclosure */}
          <p
            data-contact-animate="footer-legal"
            className="max-w-4xl font-sans text-xs leading-relaxed text-black/90"
          >
            {FOOTER_COPY.disclosure}
          </p>
        </div>
      </div>
    </footer>
  );
}
