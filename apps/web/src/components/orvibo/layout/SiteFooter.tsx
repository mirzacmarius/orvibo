import NextLink from "next/link";
import type { ComponentType, SVGProps } from "react";
import { type SiteCopy, fill } from "@/lib/orvibo/siteCopy";
import { LocaleSwitcher } from "./LocaleSwitcher";
import {
  FacebookIcon,
  InstagramIcon,
  OrviboLogo,
  XIcon,
  YouTubeIcon,
} from "../ui/icons";

/** The footer is rendered when a page is built, so its year is the build's. */
const BUILD_YEAR = new Date().getFullYear();

export interface FooterLink {
  href: string;
  label: string;
}

interface SiteFooterProps {
  copy: SiteCopy["footer"];
  homeHref: string;
  homeLabel: string;
  columns: { title: string; links: FooterLink[] }[];
  languageLabel: string;
}

/** ORVIBO's own accounts, as linked from global.orvibo.com. */
const SOCIAL: {
  href: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  {
    href: "https://www.facebook.com/orvibosmarthome/",
    label: "Facebook",
    Icon: FacebookIcon,
  },
  {
    href: "https://www.instagram.com/orvibosmarthome/",
    label: "Instagram",
    Icon: InstagramIcon,
  },
  {
    href: "https://www.youtube.com/channel/UCVc3XGag4owAbOIVJl63LCg",
    label: "YouTube",
    Icon: YouTubeIcon,
  },
  { href: "https://x.com/ORVIBO", label: "X", Icon: XIcon },
];

export function SiteFooter({
  copy,
  homeHref,
  homeLabel,
  columns,
  languageLabel,
}: SiteFooterProps) {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.07)] bg-ov-dark pb-[28px] pt-[clamp(56px,7vw,88px)] font-ov text-[15px] font-normal leading-[1.6] text-ov-on-2">
      <div className="ov-wrap">
        <div className="grid grid-cols-2 gap-[32px] min-[761px]:grid-cols-3 min-[1024px]:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="col-span-full min-[1024px]:col-span-1">
            <NextLink
              aria-label={homeLabel}
              className="inline-flex text-white"
              href={homeHref}
            >
              <OrviboLogo aria-hidden="true" className="h-[25px] w-[120px]" />
            </NextLink>
            <p className="mt-[16px] max-w-[34ch]">{copy.tagline}</p>
            <ul aria-label={copy.social} className="mt-[18px] flex gap-[10px]">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    aria-label={label}
                    className="grid h-[38px] w-[38px] place-items-center rounded-full border border-[rgba(255,255,255,0.18)] text-white transition-colors hover:border-[rgba(255,255,255,0.5)]"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-[14px] text-[14px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-white">
                {column.title}
              </h2>
              <ul>
                {column.links.map((link) => (
                  <li className="mb-[9px]" key={link.href}>
                    <NextLink
                      className="transition-colors hover:text-white"
                      href={link.href}
                    >
                      {link.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[48px] flex flex-wrap justify-between gap-[12px] border-t border-[rgba(255,255,255,0.1)] pt-[22px] text-[13.5px]">
          <span>{fill(copy.copyright, { year: BUILD_YEAR })}</span>
          <LocaleSwitcher label={languageLabel} />
        </div>
      </div>
    </footer>
  );
}
