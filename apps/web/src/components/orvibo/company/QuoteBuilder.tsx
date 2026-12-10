"use client";

import { cn } from "@v1/ui/utils";
import { useEffect, useMemo, useState } from "react";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import {
  type CompanyCopy,
  type FormCopy,
  fillCopy,
} from "@/lib/orvibo/company/copy";
import { InquiryForm } from "./InquiryForm";

type BuilderCopy = CompanyCopy<"store">["builder"];

export interface QuoteProduct {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  /** A photograph that fills its frame, not a cut-out. */
  photo: boolean;
  href: string;
}

export interface QuoteFamily {
  id: string;
  name: string;
  products: QuoteProduct[];
}

const MAX_QTY = 999;

/** "Proprietar de locuință" / "Homeowner" in the form's "I am a". */
const HOMEOWNER = 8;

function clamp(n: number): number {
  return Math.max(0, Math.min(MAX_QTY, Math.floor(n) || 0));
}

/**
 * The store page's quote list: pick products by family with quantities, see
 * the list, and send it with the inquiry form (e-mail or WhatsApp). orvibo.ro
 * has no cart, so the list lives only in this page; `?add=<slug>` (the
 * "Request a quote" buttons of the product cards) starts it with a product.
 */
export function QuoteBuilder({
  copy,
  formCopy,
  families,
  to,
  page,
  privacyHref,
}: {
  copy: BuilderCopy;
  formCopy: FormCopy;
  families: QuoteFamily[];
  to: string;
  page: string;
  privacyHref: string;
}) {
  const [family, setFamily] = useState(families[0]?.id ?? "");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const form = document.getElementById("trimite");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) =>
      setFormInView(Boolean(entry?.isIntersecting)),
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const bySlug = useMemo(() => {
    const map = new Map<string, { product: QuoteProduct; family: string }>();
    for (const f of families) {
      for (const product of f.products) {
        map.set(product.slug, { product, family: f.id });
      }
    }
    return map;
  }, [families]);

  // `?add=mixpad_7`: start with that product and show its family.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("add");
    const found = slug ? bySlug.get(slug) : undefined;
    if (!slug || !found) return;
    // eslint-disable-next-line react/set-state-in-effect -- the address is read after hydration, so server and client render the same first
    setQty((prev) => ({ ...prev, [slug]: Math.max(1, prev[slug] ?? 0) }));
    setFamily(found.family);
  }, [bySlug]);

  const set = (slug: string, n: number) =>
    setQty((prev) => {
      const value = clamp(n);
      if (value > 0) return { ...prev, [slug]: value };
      return Object.fromEntries(
        Object.entries(prev).filter(([key]) => key !== slug),
      );
    });

  // the list in the families' order
  const chosen = families.flatMap((f) =>
    f.products
      .filter((product) => (qty[product.slug] ?? 0) > 0)
      .map((product) => ({ product, n: qty[product.slug] ?? 0 })),
  );
  const pieces = chosen.reduce((sum, item) => sum + item.n, 0);
  const lines = chosen.map(({ product, n }) =>
    fillCopy(copy.line, { qty: n, name: product.name }),
  );
  const current = families.find((f) => f.id === family) ?? families[0];

  return (
    <div className="flex flex-col gap-[clamp(32px,4vw,56px)]">
      <div>
        <div
          aria-label={copy.families}
          className="flex gap-[8px] max-[760px]:-mx-[var(--ov-pad)] max-[760px]:overflow-x-auto max-[760px]:px-[var(--ov-pad)] max-[760px]:pb-[4px] max-[760px]:[scrollbar-width:none] min-[761px]:flex-wrap [&::-webkit-scrollbar]:hidden"
          role="group"
        >
          {families.map((f) => {
            const on = f.id === current?.id;
            const picked = f.products.filter(
              (product) => (qty[product.slug] ?? 0) > 0,
            ).length;
            return (
              <button
                aria-pressed={on}
                className={cn(
                  "inline-flex h-[40px] flex-none items-center gap-[7px] whitespace-nowrap rounded-full border px-[14px] text-[14px] font-medium transition-colors",
                  on
                    ? "border-ov-ink bg-ov-ink text-white"
                    : "border-ov-line-2 bg-ov-card hover:border-ov-ink",
                )}
                key={f.id}
                onClick={() => setFamily(f.id)}
                type="button"
              >
                {f.name}
                <small
                  className={cn(
                    "text-[12px]",
                    on ? "text-[rgba(255,255,255,0.65)]" : "text-ov-muted",
                  )}
                >
                  {picked > 0
                    ? `${picked}/${f.products.length}`
                    : f.products.length}
                </small>
              </button>
            );
          })}
        </div>

        <ul className="mt-[clamp(18px,2vw,28px)] grid grid-cols-1 gap-[10px] min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
          {current?.products.map((product) => {
            const n = qty[product.slug] ?? 0;
            return (
              <li
                className={cn(
                  "flex items-center gap-[14px] rounded-[14px] border bg-ov-card p-[10px] pr-[14px] transition-colors",
                  n > 0 ? "border-ov-ink" : "border-[rgba(16,18,20,0.06)]",
                )}
                key={product.slug}
              >
                <span className="relative block size-[76px] flex-none overflow-hidden rounded-[10px] bg-ov-tile">
                  <img
                    alt=""
                    className={cn(
                      "absolute",
                      product.photo
                        ? "inset-0 h-full w-full object-cover"
                        : "inset-[6px] h-[calc(100%-12px)] w-[calc(100%-12px)] object-contain",
                    )}
                    decoding="async"
                    loading="lazy"
                    src={product.image}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
                  <b className="text-[15.5px] font-medium leading-[1.25]">
                    {product.name}
                  </b>
                  <a
                    aria-label={fillCopy(copy.detailsLabel, {
                      name: product.name,
                    })}
                    className="self-start text-[13px] text-ov-muted underline underline-offset-[3px] hover:text-ov-ink"
                    href={product.href}
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    {copy.details}
                  </a>
                </span>
                {n > 0 ? (
                  <Stepper
                    copy={copy}
                    n={n}
                    name={product.name}
                    onChange={(value) => set(product.slug, value)}
                  />
                ) : (
                  <button
                    aria-label={fillCopy(copy.addLabel, { name: product.name })}
                    className={cn(siteButton("line", "sm"), "flex-none")}
                    onClick={() => set(product.slug, 1)}
                    type="button"
                  >
                    {copy.add}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className="grid scroll-mt-[calc(var(--ov-hdr)+24px)] items-start gap-[clamp(24px,4vw,56px)] min-[1024px]:grid-cols-[0.8fr_1.2fr]"
        id="trimite"
      >
        <div className="rounded-ov-lg bg-ov-card p-[clamp(20px,2.4vw,30px)] min-[1024px]:sticky min-[1024px]:top-[calc(var(--ov-hdr)+24px)]">
          <div className="flex items-baseline justify-between gap-[12px]">
            <h3 className="text-[22px] font-medium leading-[1.25]">
              {copy.listTitle}
            </h3>
            {chosen.length > 0 ? (
              <button
                className="text-[13.5px] text-ov-muted underline underline-offset-[3px] hover:text-ov-ink"
                onClick={() => setQty({})}
                type="button"
              >
                {copy.clear}
              </button>
            ) : null}
          </div>
          {chosen.length === 0 ? (
            <p className="mt-[12px] text-[15px] leading-[1.55] text-ov-muted">
              {copy.empty}
            </p>
          ) : (
            <>
              <p className="mt-[6px] text-[14px] text-ov-muted">
                {copy.products}: {chosen.length} · {copy.pieces}: {pieces}
              </p>
              <ul className="mt-[16px] divide-y divide-ov-line border-y border-ov-line">
                {chosen.map(({ product, n }) => (
                  <li
                    className="flex items-center gap-[12px] py-[10px]"
                    key={product.slug}
                  >
                    <span className="min-w-0 flex-1 text-[15px] leading-[1.35]">
                      {product.name}
                    </span>
                    <Stepper
                      copy={copy}
                      n={n}
                      name={product.name}
                      onChange={(value) => set(product.slug, value)}
                    />
                    <button
                      aria-label={fillCopy(copy.remove, { name: product.name })}
                      className="grid size-[32px] flex-none place-items-center rounded-full text-[18px] leading-none text-ov-muted hover:bg-ov-paper hover:text-ov-ink"
                      onClick={() => set(product.slug, 0)}
                      type="button"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <InquiryForm
          attachment={{ label: copy.attachment, lines }}
          copy={{ ...formCopy, title: copy.formTitle }}
          defaultType={HOMEOWNER}
          page={page}
          privacyHref={privacyHref}
          remarksPlaceholder={copy.remarksPlaceholder}
          to={to}
        />
      </div>

      {/* phones: the list is far below the cards, so say how far it got */}
      {chosen.length > 0 && !formInView ? (
        <a
          className={cn(
            siteButton("ink"),
            "fixed bottom-[24px] left-[var(--ov-pad)] right-[76px] z-30 shadow-[0_12px_30px_rgba(0,0,0,0.25)] min-[1024px]:hidden",
          )}
          href="#trimite"
        >
          {copy.toForm} · {pieces}
        </a>
      ) : null}
    </div>
  );
}

function Stepper({
  copy,
  n,
  name,
  onChange,
}: {
  copy: BuilderCopy;
  n: number;
  name: string;
  onChange: (value: number) => void;
}) {
  const button =
    "grid size-[32px] place-items-center rounded-full text-[18px] leading-none hover:bg-ov-paper disabled:opacity-40";
  return (
    <span className="flex flex-none items-center gap-[2px] rounded-full border border-ov-line-2 bg-white p-[3px]">
      <button
        aria-label={fillCopy(copy.decrease, { name })}
        className={button}
        onClick={() => onChange(n - 1)}
        type="button"
      >
        −
      </button>
      <input
        aria-label={fillCopy(copy.quantity, { name })}
        className="w-[38px] bg-transparent text-center text-[15px] font-medium tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        inputMode="numeric"
        max={MAX_QTY}
        min={0}
        onChange={(event) => {
          // an empty box while typing is not "remove"
          if (event.target.value !== "") onChange(Number(event.target.value));
        }}
        type="number"
        value={n}
      />
      <button
        aria-label={fillCopy(copy.increase, { name })}
        className={button}
        disabled={n >= MAX_QTY}
        onClick={() => onChange(n + 1)}
        type="button"
      >
        +
      </button>
    </span>
  );
}
