"use client";

import { cn } from "@v1/ui/utils";
import { type FormEvent, useId, useRef, useState } from "react";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import { mailtoLink, whatsappLink } from "@/lib/orvibo/company/contact";
import { type FormCopy, fillCopy } from "@/lib/orvibo/company/copy";
import { CheckIcon, WhatsAppIcon } from "./icons";

type FieldKey = keyof FormCopy["fields"];

/** The order of the fields, and the ones that must be filled in. */
const FIELDS: { key: FieldKey; required: boolean; full?: boolean }[] = [
  { key: "bussiness", required: true, full: true },
  { key: "name", required: true },
  { key: "company", required: false },
  { key: "email", required: true },
  { key: "phone", required: true },
  { key: "country", required: true },
  { key: "app", required: false },
  { key: "remarks", required: true, full: true },
];

const INPUT =
  "min-h-[50px] w-full rounded-[12px] border border-ov-line-2 bg-ov-card px-[14px] py-[12px] text-[16px] leading-[1.4] text-ov-ink outline-none transition-[border-color,background-color] duration-150 focus:border-ov-ink focus:bg-white aria-[invalid=true]:border-[#c2412b] aria-[invalid=true]:bg-[#fff7f5]";

/** A select with global's chevron instead of the browser's arrow. */
const SELECT =
  "cursor-pointer appearance-none bg-[url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%23101214%27%20stroke-width=%271.8%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27m6%209%206%206%206-6%27/%3E%3C/svg%3E)] bg-[length:16px_16px] bg-[position:right_14px_center] bg-no-repeat pr-[40px]";

function invalid(key: FieldKey, value: string, required: boolean): boolean {
  const v = value.trim();
  if (!v) return required;
  if (key === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (key === "phone") return v.replace(/\D/g, "").length < 7;
  return false;
}

interface InquiryFormProps {
  copy: FormCopy;
  /** Address the message goes to. */
  to: string;
  /** The page's address, written at the bottom of the message. */
  page: string;
  privacyHref: string;
  /** A first choice of "I am a" (its index in the options). */
  defaultType?: number;
  /** Words already in "What do you need?" (the planner's device list). */
  defaultRemarks?: string;
  /** A level picker above the fields (the partner form). */
  extra?: { label: string; options: string[] };
  /**
   * Lines written into the message under `label` (the store's product
   * list). While it has lines, "What do you need?" may stay empty.
   */
  attachment?: { label: string; lines: string[] };
  /** Placeholder of "What do you need?" instead of the copy's. */
  remarksPlaceholder?: string;
  className?: string;
}

/**
 * global.orvibo.com's inquiry form. orvibo.ro has no server to receive it, so
 * Send opens the visitor's email app with the message written out (to `to`),
 * and the WhatsApp button opens a chat with the same words.
 */
export function InquiryForm({
  copy,
  to,
  page,
  privacyHref,
  defaultType = 0,
  defaultRemarks = "",
  extra,
  attachment,
  remarksPlaceholder,
  className,
}: InquiryFormProps) {
  const attached = attachment?.lines.length ? attachment : undefined;
  const isRequired = (key: FieldKey, required: boolean) =>
    required && !(key === "remarks" && attached);
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [opened, setOpened] = useState(false);

  function values() {
    const data = new FormData(formRef.current ?? undefined);
    return Object.fromEntries(
      FIELDS.map(({ key }) => {
        const value = data.get(key);
        return [key, typeof value === "string" ? value : ""];
      }),
    ) as Record<FieldKey, string>;
  }

  function message(v: Record<FieldKey, string>) {
    const { options } = copy.fields.bussiness;
    const type = Number(v.bussiness) > 0 ? options[Number(v.bussiness)] : "";
    const level = extra
      ? new FormData(formRef.current ?? undefined).get("level")
      : null;
    const lines = [copy.mailIntro, ""];
    if (extra && level && Number(level) > 0) {
      lines.push(`${extra.label}: ${extra.options[Number(level)]}`);
    }
    for (const { key } of FIELDS) {
      if (key === "remarks" || key === "bussiness") continue;
      if (v[key].trim())
        lines.push(`${copy.fields[key].label}: ${v[key].trim()}`);
    }
    if (type) lines.push(`${copy.fields.bussiness.label}: ${type}`);
    if (attached) {
      lines.push(
        "",
        `${attached.label}:`,
        ...attached.lines.map((l) => `- ${l}`),
      );
    }
    if (v.remarks.trim()) lines.push("", v.remarks.trim());
    lines.push("", fillCopy(copy.fromPage, { page }));
    return {
      subject: fillCopy(copy.mailSubject, { type: type || copy.title }),
      body: lines.join("\n"),
    };
  }

  function check(keys: FieldKey[]) {
    const v = values();
    const next: Partial<Record<FieldKey, boolean>> = {};
    for (const field of FIELDS) {
      if (!keys.includes(field.key)) continue;
      const value =
        field.key === "bussiness" && v.bussiness === "0" ? "" : v[field.key];
      if (invalid(field.key, value, isRequired(field.key, field.required)))
        next[field.key] = true;
    }
    setErrors(next);
    const first = FIELDS.find((field) => next[field.key]);
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first.key}"]`)
        ?.focus();
      return null;
    }
    return v;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const v = check(FIELDS.map((field) => field.key));
    if (!v) return;
    const { subject, body } = message(v);
    window.location.href = mailtoLink(to, subject, body);
    setOpened(true);
  }

  function onWhatsApp() {
    const v = check(["bussiness", "name", "remarks"]);
    if (!v) return;
    window.open(whatsappLink(message(v).body), "_blank", "noopener");
  }

  return (
    <div
      className={cn(
        "rounded-ov-lg bg-white p-[clamp(22px,3vw,36px)] text-ov-ink shadow-[0_30px_80px_rgba(0,0,0,0.18)]",
        className,
      )}
    >
      {opened ? (
        <div className="py-[12px] text-center" role="status">
          <span className="mx-auto mb-[16px] grid size-[56px] place-items-center rounded-full bg-[#e8f5ec] text-[#15803d]">
            <CheckIcon className="size-[28px] stroke-2" />
          </span>
          <h3 className="text-[24px] font-medium">{copy.opened.title}</h3>
          <p className="mt-[6px] text-[18px] font-semibold">
            {copy.opened.desc}
          </p>
          <p className="mx-auto mt-[12px] max-w-[46ch] text-[15px] leading-[1.55] text-ov-muted">
            {fillCopy(copy.opened.text, { email: to })}
          </p>
          <div className="mt-[20px] flex flex-wrap justify-center gap-[12px]">
            <button
              className={siteButton("line", "sm")}
              onClick={() => setOpened(false)}
              type="button"
            >
              {copy.opened.again}
            </button>
            <button
              className={siteButton("line", "sm")}
              onClick={onWhatsApp}
              type="button"
            >
              <WhatsAppIcon className="size-[18px] text-[#15803d]" />
              {copy.sendWhatsapp}
            </button>
          </div>
        </div>
      ) : null}
      <form
        className={cn(opened && "hidden")}
        noValidate
        onSubmit={onSubmit}
        ref={formRef}
      >
        <h3 className="mb-[6px] text-[24px] font-medium leading-[1.25]">
          {copy.title}
        </h3>
        {extra ? (
          <label className="mb-[12px] flex flex-wrap items-center gap-[10px] text-[13.5px] font-semibold text-ov-gold-ink">
            {extra.label}
            <select
              className={cn(
                "min-h-[36px] rounded-[10px] border border-ov-line-2 bg-white px-[10px] text-[14px] font-normal text-ov-ink",
                SELECT,
                "bg-[position:right_10px_center] pr-[32px]",
              )}
              defaultValue="0"
              name="level"
            >
              {extra.options.map((option, index) => (
                <option key={option} value={index}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <p className="mb-[20px] text-[14.5px] text-ov-muted">{copy.note}</p>
        <div className="grid grid-cols-2 gap-[14px] max-[760px]:grid-cols-1">
          {FIELDS.map(({ key, required: requiredByDefault, full }) => {
            const required = isRequired(key, requiredByDefault);
            const field = copy.fields[key];
            const fieldId = `${id}-${key}`;
            const bad = Boolean(errors[key]);
            const common = {
              "aria-describedby": bad ? `${fieldId}-err` : undefined,
              "aria-invalid": bad,
              "aria-required": required,
              className: INPUT,
              id: fieldId,
              name: key,
              onInput: () =>
                bad && setErrors((prev) => ({ ...prev, [key]: false })),
              placeholder:
                key === "remarks" && remarksPlaceholder
                  ? remarksPlaceholder
                  : "placeholder" in field
                    ? field.placeholder
                    : undefined,
            };
            return (
              <div
                className={cn(
                  "flex flex-col gap-[6px]",
                  full && "col-span-2 max-[760px]:col-span-1",
                )}
                key={key}
              >
                <label
                  className="text-[13.5px] font-semibold text-ov-ink-2"
                  htmlFor={fieldId}
                >
                  {field.label}
                  {required ? (
                    <span aria-hidden="true" className="text-[#b0442f]">
                      {" *"}
                    </span>
                  ) : null}
                </label>
                {key === "bussiness" && "options" in field ? (
                  <select
                    {...common}
                    className={cn(INPUT, SELECT)}
                    defaultValue={String(defaultType)}
                  >
                    {field.options.map((option, index) => (
                      <option key={option} value={index}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : key === "remarks" ? (
                  <textarea
                    {...common}
                    className={cn(INPUT, "min-h-[110px] resize-y")}
                    defaultValue={defaultRemarks}
                    rows={4}
                  />
                ) : (
                  <input
                    {...common}
                    autoComplete={
                      key === "email"
                        ? "email"
                        : key === "phone"
                          ? "tel"
                          : key === "name"
                            ? "name"
                            : key === "company"
                              ? "organization"
                              : undefined
                    }
                    type={
                      key === "email"
                        ? "email"
                        : key === "phone" || key === "app"
                          ? "tel"
                          : "text"
                    }
                  />
                )}
                {bad ? (
                  <span
                    className="text-[13px] text-[#b0442f]"
                    id={`${fieldId}-err`}
                  >
                    {field.error}
                  </span>
                ) : null}
              </div>
            );
          })}
          <p className="col-span-2 mt-[4px] text-[13px] leading-[1.5] text-ov-muted max-[760px]:col-span-1">
            {copy.consent}{" "}
            <a className="underline" href={privacyHref}>
              {copy.privacy}
            </a>
          </p>
          <div className="col-span-2 mt-[8px] flex flex-wrap items-center gap-[14px] max-[760px]:col-span-1">
            <button
              className={cn(
                siteButton("ink"),
                "min-w-[180px] tracking-[0.06em]",
              )}
              type="submit"
            >
              {copy.send}
            </button>
            <button
              className={siteButton("line")}
              onClick={onWhatsApp}
              type="button"
            >
              <WhatsAppIcon className="size-[20px] text-[#15803d]" />
              {copy.sendWhatsapp}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
