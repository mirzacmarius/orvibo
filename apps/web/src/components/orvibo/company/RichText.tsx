import { globalHref } from "@/lib/orvibo/company/links";
import type { OrviboRoutes } from "@/lib/orvibo/routes";
import NextLink from "next/link";
import type { ReactNode } from "react";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/**
 * A line of company copy with `[label](href)` links and `**bold**`, the hrefs
 * written as on global.orvibo.com and pointed at orvibo.ro by `globalHref`.
 */
export function RichText({
  text,
  routes,
  external = false,
  linkClassName,
}: {
  text: string;
  routes: OrviboRoutes;
  /** Send site paths to global.orvibo.com (copy that describes that site). */
  external?: boolean;
  linkClassName?: string;
}) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const [, label, href, bold] = match;
    if (bold) {
      nodes.push(<strong key={index}>{bold}</strong>);
    } else if (label && href) {
      const target = globalHref(routes, href, external);
      nodes.push(
        target.startsWith("/") ? (
          <NextLink className={linkClassName} href={target} key={index}>
            {label}
          </NextLink>
        ) : (
          <a
            className={linkClassName}
            href={target}
            key={index}
            {...(target.startsWith("http")
              ? { rel: "noopener", target: "_blank" }
              : {})}
          >
            {label}
          </a>
        ),
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
