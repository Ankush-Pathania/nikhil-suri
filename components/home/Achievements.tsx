import fs from "node:fs";
import path from "node:path";
import { Container } from "@/components/layout/Container";
import {
  AchievementGallery,
  AchievementMotion,
  type AchievementGalleryEntry,
} from "@/components/achievements";
import { ACHIEVEMENTS, TRADING_MILESTONES } from "@/lib/achievements";
import "./achievements.css";

function assetExists(publicRelativePath: string): boolean {
  const normalized = publicRelativePath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", normalized));
}

/**
 * Compact Achievements & Credentials section (#proof).
 * Restricts unverified placeholder cards to development previews while preserving
 * factual milestone disclosures and transparent documentation status.
 */
export function Achievements() {
  const isDevelopment = process.env.NODE_ENV !== "production";

  const entries: AchievementGalleryEntry[] = ACHIEVEMENTS.map((item) => ({
    item,
    hasLocalAsset: assetExists(item.imagePath),
  })).filter(
    (entry) =>
      isDevelopment || (!entry.item.isPlaceholder && entry.hasLocalAsset)
  );

  return (
    <AchievementMotion className="achievements-root">
      <Container className="space-y-6 md:space-y-7">
        {/* Top Header + Factual Milestone Strip */}
        <div className="space-y-5">
          <div
            data-achievements-animate="label"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2.5"
          >
            <span className="type-mono-label text-text-primary">
              [ <span className="text-accent">05</span> — THE PROOF ]
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-text-secondary">
              RECORDS &amp; CREDENTIALS // VERIFICATION STATUS TRANSPARENT
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 id="achievements-heading" className="achievements-headline">
              <span className="achievements-headline-mask">
                <span
                  data-achievements-animate="headline-left"
                  className="block text-text-primary"
                >
                  LESS TALK.
                </span>
              </span>
              <span className="achievements-headline-mask">
                <span
                  data-achievements-animate="headline-bottom"
                  className="block text-accent"
                >
                  MORE PROOF.
                </span>
              </span>
            </h2>

            <p
              data-achievements-animate="subtitle"
              className="max-w-sm font-sans text-sm leading-relaxed text-text-secondary md:text-base lg:pb-1"
            >
              Milestones, challenges and lessons from my trading journey.
            </p>
          </div>

          {/* Compact Horizontal Statistics Strip (Thin Dividers, No Cards) */}
          <div className="relative">
            <div
              aria-hidden="true"
              data-achievements-animate="stat-divider"
              className="h-px w-full origin-left bg-border"
            />
            <dl className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {TRADING_MILESTONES.map((stat) => (
                <div
                  key={stat.id}
                  data-achievements-animate="milestone"
                  className="flex flex-col justify-between gap-1 py-3 md:px-6 md:first:pl-0 md:last:pr-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="inline-block overflow-hidden align-bottom">
                      <dd
                        data-achievements-animate="stat-figure"
                        className="font-display text-2xl font-bold tracking-tight text-text-primary tabular-nums md:text-3xl"
                      >
                        {stat.figure}
                      </dd>
                    </span>
                    <dt
                      data-achievements-animate="stat-label"
                      className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-accent"
                    >
                      {stat.label}
                    </dt>
                  </div>
                  <p
                    data-achievements-animate="stat-note"
                    className="font-mono text-[10.5px] text-text-secondary"
                  >
                    {stat.note}
                  </p>
                </div>
              ))}
            </dl>
            <div
              aria-hidden="true"
              data-achievements-animate="stat-divider"
              className="h-px w-full origin-left bg-border"
            />
          </div>
        </div>

        {/* Horizontal Draggable Achievement Gallery */}
        <AchievementGallery entries={entries} />
      </Container>
    </AchievementMotion>
  );
}
