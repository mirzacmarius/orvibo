"use client";

import type { ReactNode } from "react";

/**
 * A link to the partner application (`#apply`) that also picks the partner
 * level or the business type in its form, as global.orvibo.com does; the
 * visitor can still change both.
 */
export function PartnerApplyLink({
  level,
  type,
  className,
  children,
}: {
  /** Index in the form's level select (1 Silver, 2 Gold, 3 Platinum). */
  level?: number;
  /** Index in the form's "I am a" select (1 Distributor, 2 Installer / Integrator). */
  type?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    // A real link to the form; the click only presets two of its fields.
    // biome-ignore lint/a11y/useValidAnchor: navigates to #apply
    <a
      className={className}
      href="#apply"
      onClick={() => {
        const form = document.querySelector("#apply form");
        const pick = (name: string, value?: number) => {
          const select = form?.querySelector<HTMLSelectElement>(
            `select[name="${name}"]`,
          );
          if (select && value !== undefined) select.value = String(value);
        };
        pick("level", level);
        pick("bussiness", type);
      }}
    >
      {children}
    </a>
  );
}
