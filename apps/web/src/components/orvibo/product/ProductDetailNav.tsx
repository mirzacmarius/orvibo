"use client";

import type { ProductTab } from "@/lib/orvibo/products/types";
import { cn } from "@v1/ui/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

/** The phone layout's copy of a section has this after the section's id (ProductDefinition.PhoneView). */
const PHONE_ID = "-phone";

/** A section's node, from whichever layout is shown: the desktop one (`id`) or the phone one (`id-phone`). */
function findSection(sectionId: string) {
  return (
    [sectionId, `${sectionId}${PHONE_ID}`]
      .map((id) => document.getElementById(id))
      .find((node) => node !== null && node.getClientRects().length > 0) ?? null
  );
}

interface ProductDetailNavProps {
  title: string;
  slug: string;
  base: string;
  tabs: ProductTab[];
  stickyClassName?: string;
  /** "Products /" before the title, linking to the product's family on Produse. */
  crumbs?: { label: string; products: string; productsHref: string };
}

/** Tab look of the product menu (links, not ARIA tabs: there are no tab panels): grey, white when active (global.orvibo.com's dark bar). */
const TAB_CLASS =
  "inline-flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 h-auto rounded-none bg-transparent p-0 font-ov text-[13.5px] font-medium leading-[50px] text-ov-on-2 shadow-none transition-colors hover:text-white data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none max-[767px]:leading-[1.4]";

export function ProductDetailNav({
  title,
  slug,
  base,
  tabs,
  stickyClassName = "",
  crumbs,
}: ProductDetailNavProps) {
  const pathname = usePathname();
  const sectionTabs = tabs.filter((tab) => tab.sectionId);
  const routeTabs = tabs.filter((tab) => tab.segment);
  const [activeSection, setActiveSection] = useState(
    sectionTabs[0]?.sectionId ?? "",
  );

  const rootTab = tabs.find((tab) => !tab.segment && !tab.sectionId);

  const activeSegment =
    routeTabs.find((tab) => pathname.endsWith(`/${tab.segment}`))?.segment ??
    null;
  const activeValue =
    activeSegment ?? (activeSection || rootTab?.id || tabs[0]?.id || "");

  const scrollToSection = useCallback((sectionId: string) => {
    const node = findSection(sectionId);
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY - 56;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveSection(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const frame = requestAnimationFrame(() => scrollToSection(hash));
    return () => cancelAnimationFrame(frame);
  }, [scrollToSection]);

  useEffect(() => {
    if (sectionTabs.length === 0) return;

    // both layouts' copies: the hidden one never intersects
    const elements = sectionTabs
      .flatMap((tab) => [tab.sectionId!, `${tab.sectionId!}${PHONE_ID}`])
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        const top = id?.endsWith(PHONE_ID) ? id.slice(0, -PHONE_ID.length) : id;
        if (top) {
          setActiveSection(top);
          if (window.location.hash !== `#${top}`) {
            window.history.replaceState(null, "", `#${top}`);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [sectionTabs]);

  return (
    <div
      className={cn(
        "sticky top-0 z-40 h-[50px] min-h-[50px] w-full border-b border-[rgba(255,255,255,0.07)] bg-[rgba(13,14,16,0.92)] font-ov backdrop-blur-[20px] backdrop-saturate-[1.6] max-[767px]:h-auto",
        stickyClassName === "pZindex" && "z-50",
      )}
    >
      <div className="ov-wrap flex h-full items-center justify-between gap-[24px] max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-[9px] max-[767px]:py-[9px]">
        <nav
          aria-label={crumbs?.label}
          className="flex min-w-0 flex-1 items-center gap-[8px] overflow-hidden whitespace-nowrap text-[14px] leading-[50px] max-[767px]:whitespace-normal max-[767px]:leading-[1.4]"
        >
          {crumbs ? (
            <>
              <Link
                className="flex-none text-ov-on-2 transition-colors hover:text-white"
                href={crumbs.productsHref}
              >
                {crumbs.products}
              </Link>
              <span
                aria-hidden="true"
                className="flex-none text-ov-on-2 opacity-50"
              >
                /
              </span>
            </>
          ) : null}
          {/* The page's one h1: the product name (the bodies use h2). */}
          <h1
            aria-current="page"
            className="min-w-0 overflow-hidden text-ellipsis font-medium text-white"
          >
            {title}
          </h1>
        </nav>
        {/* Plain links (sections of this page and its other tabs), styled like tabs. */}
        <nav aria-label={title} className="flex shrink-0 max-[767px]:w-full">
          <ul className="flex h-auto items-center justify-end gap-[28px] overflow-x-auto text-ov-on-2 max-lg:gap-[22px] max-[767px]:w-full max-[767px]:justify-start">
            {tabs.map((tab) => {
              const value = tab.segment ?? tab.sectionId ?? tab.id;
              const active = value === activeValue;
              const linkProps = {
                "aria-current": active ? ("page" as const) : undefined,
                className: TAB_CLASS,
                "data-state": active ? "active" : "inactive",
              };
              if (tab.segment) {
                return (
                  <li key={tab.id}>
                    <Link
                      {...linkProps}
                      href={`${base}/product/${slug}/${tab.segment}`}
                    >
                      {tab.label}
                    </Link>
                  </li>
                );
              }

              if (tab.sectionId) {
                const sectionId = tab.sectionId;
                return (
                  <li key={tab.id}>
                    <a
                      {...linkProps}
                      aria-current={active ? "location" : undefined}
                      href={`#${sectionId}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(sectionId);
                      }}
                    >
                      {tab.label}
                    </a>
                  </li>
                );
              }

              return (
                <li key={tab.id}>
                  <Link {...linkProps} href={`${base}/product/${slug}`}>
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
