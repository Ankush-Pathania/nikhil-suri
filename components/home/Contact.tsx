import {
  ContactMotion,
  ServiceAccordion,
} from "@/components/contact";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_COMPLIANCE, SERVICES } from "@/lib/contact-config";
import "./contact.css";

/**
 * Final homepage section uniting:
 * - PART A: Work With Me editorial introduction + 4 interactive service rows
 * - PART B: Full-width solid red Neo-Brutalist footer with LET'S TALK.
 */
export function Contact() {
  const isDevelopment = process.env.NODE_ENV !== "production";

  return (
    <ContactMotion className="w-full overflow-x-clip">
      {/* PART A — Work With Me & Service Accordion */}
      <section aria-labelledby="work-with-me-heading" className="contact-work-band">
        <Container className="space-y-10 md:space-y-12">
          <header className="space-y-6">
            <div
              data-contact-animate="label"
              className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3"
            >
              <span className="type-mono-label text-text-primary">
                [ <span className="text-accent">06</span> — WORK WITH ME ]
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-text-secondary">
                ENQUIRIES &amp; COLLABORATIONS
              </span>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <h2 id="work-with-me-heading" className="contact-headline">
                <span className="contact-headline-mask">
                  <span
                    data-contact-animate="heading-left"
                    className="block text-text-primary"
                  >
                    GOOD THINGS
                  </span>
                </span>
                <span className="contact-headline-mask">
                  <span
                    data-contact-animate="heading-right"
                    className="block text-accent"
                  >
                    START HERE.
                  </span>
                </span>
              </h2>

              <p
                data-contact-animate="subtitle"
                className="max-w-sm font-sans text-sm leading-relaxed text-text-secondary md:text-base lg:pb-1"
              >
                Different ideas. New opportunities. Let&apos;s build something
                meaningful.
              </p>
            </div>
          </header>

          <ServiceAccordion
            services={SERVICES}
            isDevelopment={isDevelopment}
            financialEnabledInProduction={
              CONTACT_COMPLIANCE.financialEnquiriesEnabledInProduction
            }
          />
        </Container>
      </section>

      {/* PART B — Full-Width Red Contact & Footer */}
      <Footer isDevelopment={isDevelopment} />
    </ContactMotion>
  );
}
