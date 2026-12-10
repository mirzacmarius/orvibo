"use client";

import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  type FocusEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  LOCALES,
  LOCALE_NAMES,
  type Locale,
  switchLocalePath,
} from "@/lib/orvibo/i18n";
import type { SiteCopy } from "@/lib/orvibo/siteCopy";
import {
  ArrowIcon,
  ChevronDownIcon,
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  OrviboLogo,
} from "../ui/icons";
import { ButtonLink } from "../ui/siteButton";

/**
 * `overlay`: transparent over the page's first (dark) section until the page
 * scrolls; `sticky`: dark bar that stays on top; `static`: dark bar that
 * scrolls away (product pages, whose own menu sticks instead).
 */
export type HeaderMode = "overlay" | "sticky" | "static";

export interface HeaderLink {
  href: string;
  label: string;
}

export interface HeaderFamily {
  id: string;
  href: string;
  name: string;
  text: string;
  thumb: string;
  /** The thumb is a photograph: fill the tile instead of floating like a cut-out. */
  thumbCover?: boolean;
}

export interface HeaderSolution {
  href: string;
  title: string;
  text: string;
  /** A small copy of the solution's photograph. */
  thumb: string;
}

export interface SiteHeaderProps {
  locale: Locale;
  mode: HeaderMode;
  copy: SiteCopy["header"];
  homeHref: string;
  productsHref: string;
  contactHref: string;
  projectsHref: string;
  families: HeaderFamily[];
  solutions: HeaderSolution[];
  featured: { href: string; image: string };
  /** Plain links after the two menus: projects, news, partner, support, about. */
  links: (HeaderLink & { accent?: boolean })[];
}

type MenuId = "products" | "solutions" | "language";

export function SiteHeader({
  locale,
  mode,
  copy,
  homeHref,
  productsHref,
  contactHref,
  projectsHref,
  families,
  solutions,
  featured,
  links,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [over, setOver] = useState(mode === "overlay");
  const closeTimer = useRef<number | undefined>();
  const openedBy = useRef<"hover" | "click">("click");
  const headerRef = useRef<HTMLElement>(null);

  // transparent over the first section, dark once the page scrolls
  useEffect(() => {
    if (mode !== "overlay") return;
    const update = () => setOver(window.scrollY < 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [mode]);

  // close everything on navigation: the route changes outside this component's state
  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect -- reacts to navigation, see above
    setOpenMenu(null);
    setDrawerOpen(false);
    // eslint-disable-next-line react/exhaustive-effect-dependencies -- pathname is the trigger, not an input
  }, [pathname]);

  useEffect(() => {
    if (!openMenu && !drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu, drawerOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle("ov-lock", drawerOpen);
    return () => document.documentElement.classList.remove("ov-lock");
  }, [drawerOpen]);

  // On a mouse, hovering opens a menu and leaving closes it. A click on a menu the pointer opened pins it
  // open (instead of closing it again); a pinned menu closes on a second click, Escape or a click outside.
  const hoverOpen = (menu: MenuId) => {
    window.clearTimeout(closeTimer.current);
    if (!window.matchMedia("(hover: hover)").matches || openMenu === menu) {
      return;
    }
    openedBy.current = "hover";
    setOpenMenu(menu);
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    if (
      !window.matchMedia("(hover: hover)").matches ||
      openedBy.current === "click"
    ) {
      return;
    }
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };
  const toggle = (menu: MenuId) => {
    window.clearTimeout(closeTimer.current);
    const pin = openMenu === menu && openedBy.current === "hover";
    openedBy.current = "click";
    if (!pin) setOpenMenu(openMenu === menu ? null : menu);
  };
  const blurClose = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setOpenMenu(null);
    }
  };

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const showOver = mode === "overlay" && over && !drawerOpen;

  return (
    <>
      <a
        className="sr-only z-[90] rounded-full bg-white px-[18px] py-[10px] font-ov text-[15px] text-ov-ink focus:not-sr-only focus:fixed focus:left-[12px] focus:top-[12px]"
        href="#main"
      >
        {copy.skip}
      </a>
      <header
        className="ov-hdr"
        data-mode={mode}
        data-over={showOver ? "true" : undefined}
        ref={headerRef}
      >
        <div className="ov-wrap flex h-full items-center gap-[16px]">
          <NextLink
            aria-label={copy.home}
            className="flex flex-none items-center"
            href={homeHref}
          >
            <OrviboLogo aria-hidden="true" className="h-[23px] w-[112px]" />
          </NextLink>

          <nav
            aria-label={copy.mainNav}
            className="ml-[6px] hidden items-center min-[1024px]:flex"
          >
            <Dropdown
              id="products"
              label={copy.products}
              onBlur={blurClose}
              onEnter={() => hoverOpen("products")}
              onLeave={hoverClose}
              onToggle={() => toggle("products")}
              open={openMenu === "products"}
            >
              <div className="ov-dd-panel grid w-[min(860px,92vw)] grid-cols-[1fr_1fr_240px] gap-x-[6px] gap-y-[2px]">
                {families.map((family, index) => (
                  <NextLink
                    className="ov-dd-item col-start-auto"
                    href={family.href}
                    key={family.id}
                    style={{ gridColumn: index % 2 === 0 ? 1 : 2 }}
                  >
                    <span className="ov-dd-thumb">
                      <img
                        alt=""
                        data-cover={family.thumbCover ? "" : undefined}
                        decoding="async"
                        loading="lazy"
                        src={family.thumb}
                      />
                    </span>
                    <span className="min-w-0">
                      <b>{family.name}</b>
                      <span>{family.text}</span>
                    </span>
                  </NextLink>
                ))}
                <NextLink
                  className="relative col-start-3 row-span-5 row-start-1 flex min-h-[280px] flex-col items-start justify-end gap-[6px] overflow-hidden rounded-[16px] bg-ov-dark p-[20px] text-white"
                  href={featured.href}
                >
                  <img
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-[74%_50%]"
                    decoding="async"
                    loading="lazy"
                    src={featured.image}
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,9,11,0.85)_0%,rgba(8,9,11,0.15)_60%)]" />
                  <b className="relative text-[18px] font-semibold">
                    {copy.featured.title}
                  </b>
                  <span className="relative text-[13.5px] leading-[1.35] text-[#d9dade]">
                    {copy.featured.text}
                  </span>
                </NextLink>
                <NextLink
                  className="ov-dd-item ov-dd-foot col-span-3"
                  href={productsHref}
                >
                  {copy.allProducts}
                  <ArrowIcon className="h-[16px] w-[16px]" />
                </NextLink>
              </div>
            </Dropdown>

            <Dropdown
              id="solutions"
              label={copy.solutions}
              onBlur={blurClose}
              onEnter={() => hoverOpen("solutions")}
              onLeave={hoverClose}
              onToggle={() => toggle("solutions")}
              open={openMenu === "solutions"}
            >
              <div className="ov-dd-panel w-[380px]">
                {solutions.map((solution) => (
                  <NextLink
                    className="ov-dd-item"
                    href={solution.href}
                    key={solution.href}
                  >
                    <span className="ov-dd-thumb">
                      <img
                        alt=""
                        data-cover=""
                        decoding="async"
                        loading="lazy"
                        src={solution.thumb}
                      />
                    </span>
                    <span className="min-w-0">
                      <b>{solution.title}</b>
                      <span className="line-clamp-1">{solution.text}</span>
                    </span>
                  </NextLink>
                ))}
                <NextLink className="ov-dd-item ov-dd-foot" href={projectsHref}>
                  {copy.projectsWorldwide}
                  <ArrowIcon className="h-[16px] w-[16px]" />
                </NextLink>
              </div>
            </Dropdown>

            {links.map((link) => (
              <NextLink
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={cn("ov-nav-item", link.accent && "ov-nav-accent")}
                href={link.href}
                key={link.href}
              >
                {link.label}
              </NextLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-[8px]">
            <div
              className="relative hidden min-[1024px]:flex"
              onBlur={blurClose}
              onMouseEnter={() => hoverOpen("language")}
              onMouseLeave={hoverClose}
            >
              <button
                aria-controls="ov-menu-language"
                aria-expanded={openMenu === "language"}
                aria-label={copy.language}
                className="ov-hdr-pill inline-flex"
                onClick={() => toggle("language")}
                type="button"
              >
                <GlobeIcon className="h-[16px] w-[16px]" />
                {locale.toUpperCase()}
              </button>
              <div
                className="ov-dd"
                data-align="end"
                hidden={openMenu !== "language"}
                id="ov-menu-language"
              >
                <div className="ov-dd-panel w-[200px]">
                  {LOCALES.map((item) => (
                    <NextLink
                      aria-current={item === locale ? "true" : undefined}
                      className="ov-dd-item text-[15px] aria-[current]:font-bold"
                      href={switchLocalePath(pathname, item)}
                      hrefLang={item}
                      key={item}
                      lang={item}
                    >
                      {LOCALE_NAMES[item]}
                    </NextLink>
                  ))}
                </div>
              </div>
            </div>

            <ButtonLink
              className="hidden min-[1024px]:inline-flex"
              href={contactHref}
              size="sm"
              variant="light"
            >
              {copy.inquiry}
            </ButtonLink>

            <button
              aria-controls="ov-drawer"
              aria-expanded={drawerOpen}
              aria-label={copy.openMenu}
              className="ov-hdr-burger inline-flex min-[1024px]:hidden"
              onClick={() => setDrawerOpen(true)}
              type="button"
            >
              <MenuIcon className="h-[20px] w-[20px]" />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-label={copy.mainNav}
        aria-modal="true"
        className="ov-drawer"
        hidden={!drawerOpen}
        id="ov-drawer"
        role="dialog"
      >
        <div className="flex h-[var(--ov-hdr)] flex-none items-center justify-between border-b border-ov-line px-[var(--ov-pad)]">
          <NextLink aria-label={copy.home} href={homeHref}>
            <OrviboLogo aria-hidden="true" className="h-[23px] w-[112px]" />
          </NextLink>
          <button
            aria-label={copy.closeMenu}
            className="ov-hdr-burger inline-flex"
            onClick={() => setDrawerOpen(false)}
            type="button"
          >
            <CloseIcon className="h-[20px] w-[20px]" />
          </button>
        </div>
        <nav
          aria-label={copy.mainNav}
          className="px-[var(--ov-pad)] pb-[32px] pt-[12px]"
        >
          <DrawerGroup label={copy.products}>
            {families.map((family) => (
              <NextLink href={family.href} key={family.id}>
                {family.name}
              </NextLink>
            ))}
            <NextLink className="font-semibold" href={productsHref}>
              {copy.allProducts}
            </NextLink>
          </DrawerGroup>
          <DrawerGroup label={copy.solutions}>
            {solutions.map((solution) => (
              <NextLink href={solution.href} key={solution.href}>
                {solution.title}
              </NextLink>
            ))}
            <NextLink className="font-semibold" href={projectsHref}>
              {copy.projectsWorldwide}
            </NextLink>
          </DrawerGroup>
          {links.map((link) => (
            <NextLink
              className={cn("ov-drawer-row", link.accent && "text-ov-gold-ink")}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </NextLink>
          ))}
          <div
            className="my-[22px] flex flex-wrap gap-[8px]"
            aria-label={copy.language}
            role="group"
          >
            {LOCALES.map((item) => (
              <NextLink
                aria-current={item === locale ? "true" : undefined}
                className="rounded-full border border-ov-line-2 px-[16px] py-[8px] text-[15px] font-semibold aria-[current]:border-ov-ink aria-[current]:bg-ov-ink aria-[current]:text-white"
                href={switchLocalePath(pathname, item)}
                hrefLang={item}
                key={item}
                lang={item}
              >
                {LOCALE_NAMES[item]}
              </NextLink>
            ))}
          </div>
          <ButtonLink className="w-full" href={contactHref}>
            {copy.inquiry}
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}

function Dropdown({
  id,
  label,
  open,
  onToggle,
  onEnter,
  onLeave,
  onBlur,
  children,
}: {
  id: MenuId;
  label: string;
  open: boolean;
  onToggle: () => void;
  onEnter: () => void;
  onLeave: () => void;
  onBlur: (event: FocusEvent<HTMLDivElement>) => void;
  children: ReactNode;
}) {
  return (
    <div
      className="relative flex"
      onBlur={onBlur}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <button
        aria-controls={`ov-menu-${id}`}
        aria-expanded={open}
        className="ov-nav-item"
        data-open={open ? "true" : undefined}
        onClick={onToggle}
        type="button"
      >
        {label}
        <ChevronDownIcon
          className={cn(
            "h-[14px] w-[14px] transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      <div className="ov-dd" hidden={!open} id={`ov-menu-${id}`}>
        {children}
      </div>
    </div>
  );
}

function DrawerGroup({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <details className="group/details">
      <summary className="ov-drawer-row cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDownIcon className="h-[18px] w-[18px] transition-transform group-open/details:rotate-180" />
      </summary>
      <div className="flex flex-col pb-[12px] pt-[6px] [&>a]:px-[4px] [&>a]:py-[10px] [&>a]:text-[16px] [&>a]:text-ov-ink-2">
        {children}
      </div>
    </details>
  );
}
