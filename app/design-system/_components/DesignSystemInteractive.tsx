"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Copy,
  Layers,
  RefreshCw,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";
import {
  Badge,
  BrutalCard,
  BrutalCardContent,
  BrutalCardFooter,
  BrutalCardHeader,
  Button,
  IconButton,
  Input,
  Select,
  Textarea,
  Typography,
} from "@/components/ui";
import {
  LineReveal,
  MagneticWrap,
  RevealMask,
  ScrollReveal,
} from "@/components/motion";

const SELECT_OPTIONS = [
  { label: "0px — Sharp Neo-Brutalist (Default)", value: "none" },
  { label: "2px — Micro Functional", value: "xs" },
  { label: "4px — Maximum Allowed Radius", value: "sm" },
];

export function InteractiveButtonsDemo() {
  const [loading, setLoading] = useState(false);

  function triggerLoadingDemo() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
    }, 1200);
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Typography variant="mono-label" tone="secondary">
          Variants &amp; Hover Inversion
        </Typography>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="primary" showArrow>
            Primary Action
          </Button>
          <Button variant="secondary" showArrow>
            Secondary Action
          </Button>
          <Button variant="inverse" showArrow>
            Inverse Action
          </Button>
          <Button variant="ghost" showArrow>
            Ghost Link Style
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <Typography variant="mono-label" tone="secondary">
          Sizes &amp; Icon Controls
        </Typography>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" size="md">
            Medium
          </Button>
          <Button variant="primary" size="lg" showArrow>
            Large CTA
          </Button>
          <IconButton variant="primary" size="md" aria-label="Open external action">
            <ArrowUpRight className="h-4 w-4" />
          </IconButton>
          <IconButton variant="secondary" size="md" aria-label="Copy token reference">
            <Copy className="h-4 w-4" />
          </IconButton>
          <IconButton variant="inverse" size="md" aria-label="Adjust system settings">
            <SlidersHorizontal className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div className="space-y-3">
        <Typography variant="mono-label" tone="secondary">
          Interactive States (Loading, Disabled, Semantic Link)
        </Typography>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="primary"
            loading={loading}
            loadingLabel="Processing..."
            onClick={triggerLoadingDemo}
          >
            Test Loading State
          </Button>
          <Button variant="secondary" disabled>
            Disabled Secondary
          </Button>
          <Button variant="primary" disabled>
            Disabled Primary
          </Button>
          <Button variant="secondary" href="#grid-system" showArrow>
            Anchor Navigation
          </Button>
        </div>
      </div>
    </div>
  );
}

export function InteractiveFormDemo() {
  const [radiusMode, setRadiusMode] = useState<"none" | "xs" | "sm">("none");
  const [titleValue, setTitleValue] = useState("");
  const [notesValue, setNotesValue] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedMessage(
      `Captured form state (radius: ${radiusMode}, identifier: ${titleValue || "empty"})`
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Token Identifier"
          placeholder="e.g. primary-accent-surface"
          value={titleValue}
          onChange={(e) => setTitleValue(e.target.value)}
          leftAddon="SYS//"
          radius={radiusMode}
          helperText="Standard accessible input with monospace prefix addon."
          required
        />

        <Select
          label="Corner Radius Mode"
          options={SELECT_OPTIONS}
          value={radiusMode}
          onChange={(e) =>
            setRadiusMode(e.target.value as "none" | "xs" | "sm")
          }
          radius={radiusMode}
          helperText="Switch between 0px sharp default and 4px max functional radius."
        />

        <Input
          label="Validation Error State"
          defaultValue="invalid_hex_token"
          error="Value must reference a semantic CSS custom property."
          radius={radiusMode}
        />

        <Input
          label="Disabled Control"
          defaultValue="LOCKED // READ-ONLY"
          disabled
          radius={radiusMode}
          helperText="Disabled control maintains structural grid alignment."
        />
      </div>

      <Textarea
        label="Design Specification Notes"
        placeholder="Enter structural annotations or component constraints..."
        value={notesValue}
        onChange={(e) => setNotesValue(e.target.value)}
        radius={radiusMode}
        helperText="Resizable vertically with high-contrast red focus shadow."
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <Button type="submit" variant="primary" showArrow>
            Validate Form Controls
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setTitleValue("");
              setNotesValue("");
              setRadiusMode("none");
              setSubmittedMessage(null);
            }}
          >
            Reset
          </Button>
        </div>

        {submittedMessage && (
          <Badge variant="success" indicator>
            {submittedMessage}
          </Badge>
        )}
      </div>
    </form>
  );
}

export function InteractiveMotionDemo() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Typography variant="body-sm" tone="secondary">
          Motion uses GPU-accelerated transforms and lazy-loads GSAP/Lenis only on demand.
        </Typography>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          onClick={() => setReplayKey((k) => k + 1)}
        >
          Replay Entrances
        </Button>
      </div>

      <div key={replayKey} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BrutalCard variant="outlined" padding="md" crosshairs>
          <BrutalCardHeader>
            <Badge variant="red">MASK REVEAL + LINE</Badge>
            <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
          </BrutalCardHeader>
          <BrutalCardContent>
            <RevealMask staggerIndex={0}>
              <Typography variant="h3" uppercase>
                Precision Editorial Motion
              </Typography>
            </RevealMask>
            <LineReveal tone="accent" thickness={2} delayMs={150} />
            <RevealMask staggerIndex={2}>
              <Typography variant="body-sm" tone="secondary">
                Staggered mask reveals and scaleX border entrances without layout shifts.
              </Typography>
            </RevealMask>
          </BrutalCardContent>
        </BrutalCard>

        <ScrollReveal engine="gsap" yOffset={24}>
          <BrutalCard variant="dark" padding="md" topAccent>
            <BrutalCardHeader>
              <Badge variant="outlined" indicator>
                LAZY GSAP SCROLLTRIGGER
              </Badge>
              <Activity className="h-4 w-4 text-accent" aria-hidden="true" />
            </BrutalCardHeader>
            <BrutalCardContent>
              <Typography variant="h3" uppercase>
                On-Demand GSAP Engine
              </Typography>
              <Typography variant="body-sm" tone="secondary">
                GSAP and ScrollTrigger are dynamically imported only when a client component
                explicitly requests <code className="font-mono text-text-primary">engine=&quot;gsap&quot;</code>.
              </Typography>
            </BrutalCardContent>
            <BrutalCardFooter>
              <MagneticWrap strength={8}>
                <Button variant="primary" size="sm" showArrow>
                  Magnetic Target
                </Button>
              </MagneticWrap>
              <span className="type-caption text-text-secondary">
                Disabled on touch &amp; reduced-motion
              </span>
            </BrutalCardFooter>
          </BrutalCard>
        </ScrollReveal>
      </div>

      <ScrollReveal engine="css" yOffset={16}>
        <BrutalCard variant="dark" padding="sm">
          <div className="flex items-center gap-3">
            <Layers className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <Typography variant="body-sm" tone="secondary">
              Default <code className="font-mono text-text-primary">ScrollReveal</code> uses zero-bundle
              IntersectionObserver + CSS transitions, honoring{" "}
              <code className="font-mono text-text-primary">prefers-reduced-motion</code>.
            </Typography>
          </div>
        </BrutalCard>
      </ScrollReveal>
    </div>
  );
}
