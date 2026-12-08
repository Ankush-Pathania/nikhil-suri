import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compass, Grid as GridIcon, Ruler, ShieldCheck } from "lucide-react";
import { Container, Grid, SectionWrapper } from "@/components/layout";
import { Marquee } from "@/components/motion";
import {
  Badge,
  BrutalCard,
  BrutalCardContent,
  BrutalCardFooter,
  BrutalCardHeader,
  Button,
  Divider,
  SectionLabel,
  StatCard,
  Typography,
} from "@/components/ui";
import { COLOR_PALETTE_TOKENS, SPACING_SCALE } from "@/lib/design-tokens";
import {
  InteractiveButtonsDemo,
  InteractiveFormDemo,
  InteractiveMotionDemo,
} from "./_components/DesignSystemInteractive";

export const metadata: Metadata = {
  title: "Design System Preview",
  description: "Development-only Neo-Brutalist design system verification route.",
  robots: {
    index: false,
    follow: false,
  },
};

const COLOR_GROUPS = [
  "Surfaces & Canvas",
  "Brand Accents",
  "Typography & Borders",
  "Functional Status",
] as const;

const SHADOW_SAMPLES = [
  { label: "Small / Black", className: "shadow-brutal-sm-black bg-surface border border-border-strong" },
  { label: "Medium / Black", className: "shadow-brutal-md-black bg-surface border border-border-strong" },
  { label: "Large / Black", className: "shadow-brutal-lg-black bg-surface border border-border-strong" },
  { label: "Small / White", className: "shadow-brutal-sm-white bg-bg border border-border-strong" },
  { label: "Medium / White", className: "shadow-brutal-md-white bg-bg border border-border-strong" },
  { label: "Large / White", className: "shadow-brutal-lg-white bg-bg border border-border-strong" },
  { label: "Small / Red", className: "shadow-brutal-sm-red bg-bg border border-border-strong" },
  { label: "Medium / Red", className: "shadow-brutal-md-red bg-bg border border-border-strong" },
  { label: "Large / Red", className: "shadow-brutal-lg-red bg-bg border border-border-strong" },
] as const;

const JUMP_LINKS = [
  { href: "#colors", label: "01 Colors" },
  { href: "#typography", label: "02 Typography" },
  { href: "#buttons", label: "03 Buttons" },
  { href: "#cards", label: "04 Cards" },
  { href: "#badges", label: "05 Badges & Dividers" },
  { href: "#forms", label: "06 Forms" },
  { href: "#spacing", label: "07 Spacing" },
  { href: "#shadows", label: "08 Borders & Shadows" },
  { href: "#motion", label: "09 Motion" },
  { href: "#grid-system", label: "10 Responsive Grid" },
] as const;

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg text-text-primary">
      {/* Specimen Header */}
      <SectionWrapper
        surface="deep"
        spacing="compact"
        texture="grid"
        borderBottom
        crosshairs
      >
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="red" indicator>
                DEV-ONLY SPECIMEN
              </Badge>
              <Badge variant="outlined">NOINDEX // PHASE 01</Badge>
            </div>
            <span className="type-mono-label text-text-secondary">
              ROUTE: /DESIGN-SYSTEM
            </span>
          </div>

          <div className="space-y-4">
            <Typography variant="display-l" as="h1">
              Black &amp; Red{" "}
              <Typography variant="display-l" as="span" highlight>
                Neo-Brutalism
              </Typography>
            </Typography>
            <Typography variant="body-lg" tone="secondary" className="max-w-3xl">
              Foundational visual tokens, typography scale, accessible form primitives,
              hard-edge surfaces, and on-demand motion architecture for the Nikhil Suri
              portfolio system.
            </Typography>
          </div>

          <nav aria-label="Design system sections" className="flex flex-wrap gap-2 pt-2">
            {JUMP_LINKS.map((item) => (
              <Button
                key={item.href}
                href={item.href}
                variant="secondary"
                size="sm"
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </SectionWrapper>

      {/* 01. Color Palette */}
      <SectionWrapper id="colors" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={1}
            label="Semantic Color System"
            meta="WCAG AA VERIFIED"
            showCrosshair
          />

          <div className="space-y-10">
            {COLOR_GROUPS.map((group) => {
              const items = COLOR_PALETTE_TOKENS.filter((t) => t.group === group);
              return (
                <div key={group} className="space-y-4">
                  <Typography variant="mono-label" tone="secondary">
                    {group}
                  </Typography>
                  <Grid variant="quarters" gap="sm">
                    {items.map((token) => (
                      <BrutalCard key={token.varName} variant="dark" padding="sm">
                        <div
                          className="mb-4 h-16 w-full border border-border-strong"
                          style={{ backgroundColor: `var(${token.varName})` }}
                        />
                        <div className="space-y-1">
                          <Typography variant="h4">{token.name}</Typography>
                          <p className="type-caption text-accent">{token.varName}</p>
                          <p className="type-body-sm text-text-secondary">{token.role}</p>
                        </div>
                      </BrutalCard>
                    ))}
                  </Grid>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* 02. Typography Hierarchy */}
      <SectionWrapper id="typography" surface="surface" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={2}
            label="Typography Hierarchy"
            meta="SPACE GROTESK / MANROPE / IBM PLEX MONO"
          />

          <div className="divide-y divide-border border border-border bg-bg">
            {[
              { variant: "display-xl", title: "Display XL", spec: "clamp(3rem..9rem) // Space Grotesk", sample: "RAW CONVICTION" },
              { variant: "display-l", title: "Display L", spec: "clamp(2.5rem..6rem) // Space Grotesk", sample: "BUILT IN PUBLIC" },
              { variant: "h1", title: "Heading H1", spec: "clamp(2.25rem..5.5rem) // Space Grotesk", sample: "Discipline Over Noise" },
              { variant: "h2", title: "Heading H2", spec: "clamp(1.75rem..4rem) // Space Grotesk", sample: "Systematic Execution" },
              { variant: "h3", title: "Heading H3", spec: "clamp(1.375rem..2.25rem) // Space Grotesk", sample: "Editorial Streetwear Architecture" },
              { variant: "h4", title: "Heading H4", spec: "clamp(1.125rem..1.5rem) // Space Grotesk", sample: "Structural Grid & Component Rules" },
              { variant: "body-lg", title: "Body Large", spec: "18–20px // Manrope", sample: "High-contrast body copy engineered for clean editorial legibility across desktop and mobile viewports." },
              { variant: "body", title: "Body Default", spec: "16px // Manrope", sample: "Default paragraph typography balances dense technical storytelling with generous line height." },
              { variant: "body-sm", title: "Body Small", spec: "14px // Manrope", sample: "Supporting annotations, helper instructions, and compact card copy." },
              { variant: "caption", title: "Caption", spec: "12px // IBM Plex Mono", sample: "INDEX // 01 — METADATA & TIMESTAMP FORMAT" },
              { variant: "mono-label", title: "Mono Label", spec: "12px Uppercase // IBM Plex Mono", sample: "SYS_STATUS: READY // ZERO_ROUNDING" },
            ].map((row) => (
              <div
                key={row.variant}
                className="grid grid-cols-1 gap-4 p-5 md:grid-cols-12 md:items-baseline"
              >
                <div className="space-y-1 md:col-span-4">
                  <Badge variant="outlined" size="sm">
                    {row.title}
                  </Badge>
                  <p className="type-caption text-text-secondary">{row.spec}</p>
                </div>
                <div className="min-w-0 md:col-span-8">
                  <Typography variant={row.variant as Parameters<typeof Typography>[0]["variant"]}>
                    {row.sample}
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 03. Buttons & States */}
      <SectionWrapper id="buttons" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={3}
            label="Button System & Interactive States"
            meta="PRIMARY / SECONDARY / INVERSE / GHOST"
          />
          <BrutalCard variant="dark" padding="lg">
            <InteractiveButtonsDemo />
          </BrutalCard>
        </div>
      </SectionWrapper>

      {/* 04. Card Variants & StatCards */}
      <SectionWrapper id="cards" surface="deep" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={4}
            label="BrutalCard Variants & StatCard"
            meta="DARK / OUTLINED / RED / INVERSE"
          />

          <Grid variant="split" gap="md">
            <BrutalCard variant="dark" interactive topAccent crosshairs>
              <BrutalCardHeader>
                <Badge variant="red">DARK VARIANT</Badge>
                <span className="type-mono-label text-text-secondary">01</span>
              </BrutalCardHeader>
              <BrutalCardContent>
                <Typography variant="h3">Primary Surface Frame</Typography>
                <Typography variant="body-sm" tone="secondary">
                  Standard card surface with hairline border, strategic red top rule,
                  corner crosshairs, and hover shadow lift.
                </Typography>
              </BrutalCardContent>
              <BrutalCardFooter>
                <span className="type-caption text-text-secondary">BORDER: 1PX SOLID</span>
                <Button variant="ghost" size="sm" showArrow>
                  Inspect
                </Button>
              </BrutalCardFooter>
            </BrutalCard>

            <BrutalCard variant="outlined" interactive shadow="sm" shadowTone="white">
              <BrutalCardHeader>
                <Badge variant="outlined">OUTLINED VARIANT</Badge>
                <span className="type-mono-label text-text-secondary">02</span>
              </BrutalCardHeader>
              <BrutalCardContent>
                <Typography variant="h3">High-Contrast Frame</Typography>
                <Typography variant="body-sm" tone="secondary">
                  2px strong border on canvas black with crisp white hard offset shadow
                  and interactive red border transition.
                </Typography>
              </BrutalCardContent>
              <BrutalCardFooter>
                <span className="type-caption text-text-secondary">BORDER: 2PX STRONG</span>
                <Button variant="secondary" size="sm" showArrow>
                  Inspect
                </Button>
              </BrutalCardFooter>
            </BrutalCard>

            <BrutalCard variant="red" interactive crosshairs>
              <BrutalCardHeader>
                <Badge variant="inverse">RED ACCENT VARIANT</Badge>
                <span className="type-mono-label text-text-inverse">03</span>
              </BrutalCardHeader>
              <BrutalCardContent>
                <Typography variant="h3" tone="inverse">
                  Strategic Impact Block
                </Typography>
                <Typography variant="body-sm" tone="inverse">
                  Reserved for high-priority announcements or focal statements with
                  WCAG AA+ black ink on primary red.
                </Typography>
              </BrutalCardContent>
              <BrutalCardFooter>
                <span className="type-caption text-text-inverse">CONTRAST: 5.55:1</span>
                <Button variant="inverse" size="sm" showArrow>
                  Inspect
                </Button>
              </BrutalCardFooter>
            </BrutalCard>

            <BrutalCard variant="inverse" interactive shadow="md" shadowTone="red">
              <BrutalCardHeader>
                <Badge variant="red">INVERSE VARIANT</Badge>
                <span className="type-mono-label text-text-inverse">04</span>
              </BrutalCardHeader>
              <BrutalCardContent>
                <Typography variant="h3" tone="inverse">
                  Editorial Paper Contrast
                </Typography>
                <Typography variant="body-sm" tone="inverse">
                  Stark off-white block paired with deep black framing and a 5px red
                  offset shadow for editorial contrast breaks.
                </Typography>
              </BrutalCardContent>
              <BrutalCardFooter>
                <span className="type-caption text-text-inverse">SHADOW: 5PX RED</span>
                <Button variant="primary" size="sm" showArrow>
                  Inspect
                </Button>
              </BrutalCardFooter>
            </BrutalCard>
          </Grid>

          <div className="space-y-4">
            <Typography variant="mono-label" tone="secondary">
              StatCard Primitive (System Token Values Only)
            </Typography>
            <Grid variant="quarters" gap="sm">
              <StatCard
                index={1}
                label="Desktop Grid"
                value="12"
                unit="COLS"
                delta="4 / 8 / 12"
                deltaTone="info"
                caption="Responsive breakpoints"
                icon={<GridIcon className="h-4 w-4" />}
              />
              <StatCard
                index={2}
                label="Max Content Width"
                value="1440"
                unit="PX"
                delta="64PX GUTTER"
                deltaTone="neutral"
                caption="Desktop container"
                icon={<Ruler className="h-4 w-4" />}
              />
              <StatCard
                index={3}
                label="Base Spacing Unit"
                value="4"
                unit="PX"
                delta="13 TOKENS"
                deltaTone="success"
                caption="4px -> 160px scale"
                icon={<Compass className="h-4 w-4" />}
              />
              <StatCard
                index={4}
                label="Contrast Standard"
                value="AA+"
                unit="WCAG"
                delta="VERIFIED"
                deltaTone="success"
                caption="Text & controls"
                variant="outlined"
                crosshairs
                icon={<ShieldCheck className="h-4 w-4" />}
              />
            </Grid>
          </div>
        </div>
      </SectionWrapper>

      {/* 05. Badges & Dividers */}
      <SectionWrapper id="badges" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel index={5} label="Badges & Editorial Dividers" meta="MICRO-TAGS" />

          <BrutalCard variant="dark" padding="md">
            <div className="space-y-6">
              <div className="space-y-3">
                <Typography variant="mono-label" tone="secondary">
                  Badge Variants &amp; Functional Status
                </Typography>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="default" indicator>Default</Badge>
                  <Badge variant="red" indicator>Primary Red</Badge>
                  <Badge variant="outlined">Outlined</Badge>
                  <Badge variant="inverse">Inverse</Badge>
                  <Badge variant="success" indicator>Success</Badge>
                  <Badge variant="warning" indicator>Warning</Badge>
                  <Badge variant="error" indicator>Error</Badge>
                  <Badge variant="info" indicator>Info</Badge>
                  <Badge variant="default" size="sm" radius="xs">2px Functional</Badge>
                </div>
              </div>

              <Divider variant="subtle" label="DIVIDER SPECIMENS" crosshairs />

              <div className="space-y-5">
                <Divider variant="subtle" />
                <Divider variant="strong" label="SECTION BREAK // STRONG" />
                <Divider variant="accent" crosshairs />
                <Divider variant="dashed" label="TECHNICAL BOUNDARY" />
              </div>
            </div>
          </BrutalCard>
        </div>
      </SectionWrapper>

      {/* 06. Form Controls */}
      <SectionWrapper id="forms" surface="surface" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={6}
            label="Form Controls"
            meta="INPUT / TEXTAREA / SELECT"
          />
          <BrutalCard variant="dark" padding="lg">
            <InteractiveFormDemo />
          </BrutalCard>
        </div>
      </SectionWrapper>

      {/* 07. Spacing System */}
      <SectionWrapper id="spacing" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel index={7} label="4px Spacing System" meta="4PX TO 160PX" />
          <BrutalCard variant="dark" padding="md">
            <div className="space-y-3">
              {SPACING_SCALE.map((item) => (
                <div
                  key={item.token}
                  className="grid grid-cols-12 items-center gap-4 border-b border-border/50 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="type-caption col-span-4 text-text-secondary md:col-span-3">
                    {item.token} ({item.px}px)
                  </span>
                  <div className="col-span-8 md:col-span-9">
                    <div
                      className="h-4 bg-accent"
                      style={{ width: `min(100%, var(${item.token}))` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </BrutalCard>
        </div>
      </SectionWrapper>

      {/* 08. Borders, Shadows & Textures */}
      <SectionWrapper id="shadows" surface="deep" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={8}
            label="Borders, Hard Offset Shadows & Textures"
            meta="3PX / 5PX / 8PX"
          />

          <Grid variant="thirds" gap="lg">
            {SHADOW_SAMPLES.map((sample) => (
              <div
                key={sample.label}
                className={`flex min-h-28 flex-col justify-between p-5 ${sample.className}`}
              >
                <span className="type-mono-label text-accent">HARD OFFSET</span>
                <Typography variant="h4">{sample.label}</Typography>
              </div>
            ))}
          </Grid>

          <Grid variant="split" gap="md">
            <div className="bg-brutal-grid flex min-h-36 flex-col justify-between border border-border p-6">
              <Badge variant="outlined">BG-BRUTAL-GRID</Badge>
              <Typography variant="body-sm" tone="secondary">
                48px architectural hairline grid background texture.
              </Typography>
            </div>
            <div className="bg-brutal-grain relative flex min-h-36 flex-col justify-between border-2 border-border-strong bg-surface p-6">
              <Badge variant="red">BG-BRUTAL-GRAIN + 2PX BORDER</Badge>
              <Typography variant="body-sm" tone="secondary">
                Minimal 4px tactile grain overlay over dark primary surface.
              </Typography>
            </div>
          </Grid>
        </div>
      </SectionWrapper>

      {/* 09. Motion Design System */}
      <SectionWrapper id="motion" spacing="compact" borderBottom>
        <div className="space-y-10">
          <SectionLabel
            index={9}
            label="Motion Architecture"
            meta="REDUCED-MOTION SAFE"
          />

          <InteractiveMotionDemo />

          <div className="space-y-4 pt-4">
            <Marquee
              variant="red"
              items={[
                "BLACK & RED NEO-BRUTALISM",
                "150MS FAST",
                "300MS NORMAL",
                "600MS SLOW",
                "1000MS CINEMATIC",
              ]}
            />
            <Marquee
              variant="outlined"
              reverse
              items={[
                "SPACE GROTESK DISPLAY",
                "MANROPE BODY",
                "IBM PLEX MONO DATA",
                "ZERO ROUNDING DEFAULT",
              ]}
            />
          </div>
        </div>
      </SectionWrapper>

      {/* 10. Responsive Grid Behavior */}
      <SectionWrapper id="grid-system" surface="surface" spacing="compact">
        <div className="space-y-10">
          <SectionLabel
            index={10}
            label="Responsive 4 / 8 / 12 Column Grid"
            meta="MAX 1440PX"
          />

          <Grid variant="responsive" gap="sm">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-16 items-center justify-center border border-border bg-bg font-mono text-xs text-text-secondary"
              >
                COL {idx + 1}
              </div>
            ))}
          </Grid>

          <div className="space-y-3">
            <Typography variant="mono-label" tone="secondary">
              Asymmetric Bento Composition Example
            </Typography>
            <Grid variant="bento" gap="md">
              <BrutalCard
                variant="outlined"
                padding="md"
                className="col-span-1 md:col-span-4 lg:col-span-7"
              >
                <Badge variant="red">7 / 12 DESKTOP</Badge>
                <Typography variant="h3" className="mt-4">
                  Primary Asymmetric Lead Block
                </Typography>
              </BrutalCard>
              <BrutalCard
                variant="dark"
                padding="md"
                className="col-span-1 md:col-span-2 lg:col-span-5"
              >
                <Badge variant="outlined">5 / 12 DESKTOP</Badge>
                <Typography variant="h4" className="mt-4">
                  Secondary Bento Rail
                </Typography>
              </BrutalCard>
              <BrutalCard
                variant="dark"
                padding="md"
                className="col-span-1 md:col-span-3 lg:col-span-4"
              >
                <Badge variant="default">4 / 12 DESKTOP</Badge>
                <Typography variant="h4" className="mt-4">
                  Module A
                </Typography>
              </BrutalCard>
              <BrutalCard
                variant="inverse"
                padding="md"
                className="col-span-1 md:col-span-3 lg:col-span-8"
              >
                <Badge variant="red">8 / 12 DESKTOP</Badge>
                <Typography variant="h4" tone="inverse" className="mt-4">
                  Wide Inverse Editorial Module
                </Typography>
              </BrutalCard>
            </Grid>
          </div>

          <Container bleed className="border-t border-border pt-6">
            <Typography variant="caption" tone="secondary">
              END OF PHASE 01 DESIGN SYSTEM SPECIMEN — EXCLUDED FROM PRODUCTION.
            </Typography>
          </Container>
        </div>
      </SectionWrapper>
    </main>
  );
}
