"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { ServiceId, ServiceItem } from "@/lib/contact-config";
import { ServiceRow } from "./ServiceRow";

export interface ServiceAccordionProps {
  services: readonly ServiceItem[];
  isDevelopment: boolean;
  financialEnabledInProduction: boolean;
}

/**
 * Single-open accessible service accordion with arrow-key navigation
 * and production compliance gating for financial enquiry rows.
 */
export function ServiceAccordion({
  services,
  isDevelopment,
  financialEnabledInProduction,
}: ServiceAccordionProps) {
  const [expandedId, setExpandedId] = useState<ServiceId | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function isRowDisabled(service: ServiceItem): boolean {
    if (!service.requiresComplianceConfirmation) return false;
    if (service.complianceConfirmed) return false;
    // Allow previewing descriptions in development; keep disabled in production
    return !isDevelopment && !financialEnabledInProduction;
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const enabledIndices = services
      .map((s, idx) => (!isRowDisabled(s) ? idx : -1))
      .filter((idx) => idx !== -1);

    if (enabledIndices.length === 0) return;

    const currentPos = enabledIndices.indexOf(index);
    let targetIndex = -1;

    if (e.key === "ArrowDown") {
      targetIndex = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowUp") {
      targetIndex =
        enabledIndices[
          (currentPos - 1 + enabledIndices.length) % enabledIndices.length
        ];
    } else if (e.key === "Home") {
      targetIndex = enabledIndices[0];
    } else if (e.key === "End") {
      targetIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIndex !== -1) {
      e.preventDefault();
      buttonRefs.current[targetIndex]?.focus();
    }
  }

  return (
    <div className="w-full">
      {services.map((service, idx) => (
        <ServiceRow
          key={service.id}
          service={service}
          isExpanded={expandedId === service.id}
          isDisabled={isRowDisabled(service)}
          isDevelopment={isDevelopment}
          onToggle={() =>
            setExpandedId((prev) => (prev === service.id ? null : service.id))
          }
          onKeyDown={(e) => handleKeyDown(e, idx)}
          buttonRef={(el) => {
            buttonRefs.current[idx] = el;
          }}
        />
      ))}
      <div
        aria-hidden="true"
        data-contact-animate="row-divider"
        className="h-px w-full origin-left bg-border"
      />
    </div>
  );
}
