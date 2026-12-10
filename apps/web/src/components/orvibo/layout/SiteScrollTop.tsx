"use client";

import { useEffect, useState } from "react";
import { ChevronDownIcon } from "../ui/icons";

/** A round "back to top" button once the page has scrolled a screen. */
export function SiteScrollTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 600);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      aria-label={label}
      className="fixed bottom-[24px] right-[20px] z-[50] grid h-[44px] w-[44px] place-items-center rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(16,18,20,0.72)] text-white shadow-ov-lift backdrop-blur-[12px] transition-colors hover:bg-ov-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ov-gold"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      type="button"
    >
      <ChevronDownIcon className="h-[18px] w-[18px] rotate-180" />
    </button>
  );
}
