"use client";

import { ArrowRight, CalendarCheck, Check, ChevronDown, CircleAlert, LoaderCircle, Mail } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import { NOT_SURE_ID, NOT_SURE_TITLE, getServiceTitle, services, type ServiceAccent } from "@/data/services";
import {
  HONEYPOT_FIELD,
  FILL_MS_FIELD,
  inquirySchema,
  normalizeInstagram,
  normalizeWebsite,
  type InquiryField,
  type InquiryResponse,
} from "@/lib/inquiry-schema";
import { site } from "@/data/site";
import { inquiryForm } from "@/data/contact";
import { SELECT_SERVICE_EVENT, SELECT_START_EVENT } from "@/lib/select-service";
import { getCopy } from "@/lib/i18n";

type TextField = Exclude<InquiryField, "services">;
type Values = Record<TextField, string> & { services: string[] };
type Errors = Partial<Record<InquiryField, string>>;
type Status = "idle" | "submitting" | "success";

const MESSAGE_MAX = 3000;
// Order errors are announced and focused in: the order fields appear on screen.
const FIELD_ORDER: InquiryField[] = ["start", "fullName", "email", "phone", "company", "services", "message", "website", "businessType", "instagram", "budget"];
// Optional fields tucked into "Add business details", opened automatically when one has an error.
const DETAIL_FIELDS: InquiryField[] = ["website", "businessType", "instagram", "budget"];
const DEFAULT_START = inquiryForm.startOptions[0].id;
const EMPTY: Values = {
  start: DEFAULT_START,
  fullName: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  businessType: "",
  instagram: "",
  budget: "",
  services: [],
  message: "",
};

const isEmpty = (v: string | string[]) => (Array.isArray(v) ? v.length === 0 : !v);

/**
 * Toggle one service in a selection. "Not sure yet" stands alone: choosing it clears the
 * others, and choosing any service clears it.
 */
function toggleService(current: string[], id: string, on: boolean): string[] {
  if (id === NOT_SURE_ID) return on ? [NOT_SURE_ID] : [];
  const rest = current.filter((s) => s !== id && s !== NOT_SURE_ID);
  return on ? [...rest, id] : rest;
}

function validate(values: Values): Errors {
  const result = inquirySchema.safeParse(values);
  if (result.success) return {};
  const errors: Errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as InquiryField;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

// Shared control styles: 16px+ text (no iOS zoom), 52px tall, brand focus ring.
const control =
  "w-full rounded-xl bg-field text-base text-ink caret-pink-deep placeholder:text-ink-soft ring-1 ring-inset ring-ink/60 " +
  "transition-[box-shadow,background-color] duration-200 ease-(--ease-out-quart) outline-none " +
  "disabled:cursor-wait disabled:opacity-70 hover:ring-ink/80 focus-visible:ring-2 focus-visible:ring-pink-deep focus-visible:shadow-halo " +
  "aria-invalid:ring-pink-deep/70 aria-invalid:bg-pink/[0.04]";

const label = "mb-2 block text-sm font-medium text-ink";

// Selected service chips take that service's pastel (static class names so Tailwind sees them).
const accentChecked: Record<ServiceAccent, string> = {
  butter: "has-checked:bg-butter",
  lime: "has-checked:bg-lime",
  sky: "has-checked:bg-sky",
  lilac: "has-checked:bg-lilac",
};
const accentDot: Record<ServiceAccent, string> = {
  butter: "bg-butter",
  lime: "bg-lime",
  sky: "bg-sky",
  lilac: "bg-lilac",
};

// One choice as a pill: a real checkbox or radio (keyboard, screen readers) under a styled label.
const chip =
  "group/chip relative inline-flex min-h-11 max-w-full cursor-pointer items-center gap-2.5 rounded-full bg-field py-2 pr-4 pl-3 " +
  "text-start text-[0.95rem] leading-normal text-ink ring-1 ring-inset ring-ink/60 " +
  "transition-[background-color,box-shadow,transform] duration-300 ease-(--ease-out-quart) " +
  "has-disabled:cursor-wait has-disabled:opacity-70 hover:ring-ink/60 active:scale-[0.97] has-checked:ring-ink has-focus-visible:ring-2 has-focus-visible:ring-pink-deep has-focus-visible:shadow-halo";

const GENERIC_ERROR = "Something went wrong while sending. Please try again, or reach out on Instagram.";

const arabicErrors: Record<string, string> = {
  "Please enter your full name.": "يرجى إدخال الاسم الكامل.",
  "That name is a little long — 100 characters max.": "الاسم طويل، الحد الأقصى 100 حرف.",
  "Please keep the industry under 120 characters.": "يرجى ألا يزيد المجال عن 120 حرفًا.",
  "Please keep the company name under 120 characters.": "يرجى ألا يزيد اسم الشركة عن 120 حرفًا.",
  "Use letters, numbers, periods or underscores (max 30).": "يُسمح بالحروف الإنجليزية والأرقام والنقاط والشرطات السفلية، بحد أقصى 30 حرفًا.",
  "Please enter your email address.": "يرجى إدخال البريد الإلكتروني.",
  "That email is too long.": "البريد الإلكتروني طويل جدًا.",
  "Please enter a valid email address.": "يرجى إدخال بريد إلكتروني صحيح.",
  "Please choose from the listed services.": "يرجى اختيار خدمة من القائمة.",
  "Please choose at least one service.": "يرجى اختيار خدمة واحدة على الأقل.",
  "Please keep it under 3000 characters.": "يرجى ألا تتجاوز التفاصيل 3000 حرف.",
  "Please enter a valid phone or WhatsApp number, like +20 100 123 4567.": "يرجى إدخال رقم هاتف أو واتساب صحيح، مثل ‎+20 100 123 4567.",
  "Please enter a valid website address, like example.com.": "يرجى إدخال رابط موقع صحيح، مثل example.com.",
  "Please keep the website address under 200 characters.": "يرجى ألا يزيد رابط الموقع عن 200 حرف.",
  "Please choose a budget from the list.": "يرجى اختيار الميزانية من القائمة.",
  "Please choose how you'd like to start.": "يرجى اختيار طريقة البدء.",
};

// Interface words for each language. Business copy (options, placeholders) lives in src/data/contact.ts.
const COPY = {
  en: {
    letterhead: "Dear Nat,",
    replyNote: "I reply by email",
    start: "How would you like to start?",
    startOptions: Object.fromEntries(inquiryForm.startOptions.map((o) => [o.id, o.label])) as Record<string, string>,
    fullName: "Full name",
    email: "Email address",
    phone: "Phone / WhatsApp",
    company: "Company or brand name",
    services: "Services interested in",
    chooseAny: "(choose any)",
    notSure: NOT_SURE_TITLE,
    message: "Business goals / project brief",
    messagePlaceholder: inquiryForm.goalsPlaceholder,
    details: "Add business details",
    detailsHint: inquiryForm.askBudget ? "Website, industry, Instagram and budget help me prepare." : "Website, industry and Instagram help me prepare.",
    website: "Website",
    industry: "Industry",
    industryPlaceholder: inquiryForm.industryPlaceholder,
    instagram: "Instagram username",
    budget: "Monthly marketing budget",
    budgetPlaceholder: "Choose a range",
    budgetOptions: Object.fromEntries(inquiryForm.budgetOptions.map((o) => [o.id, o.label])) as Record<string, string>,
    optional: "(optional)",
    required: "Required fields",
    send: "Send inquiry",
    sending: "Sending…",
    notSent: "Your inquiry wasn't sent.",
    instagramCta: `Message ${site.instagram.handle} on Instagram`,
    newTab: " (opens in a new tab)",
    characters: " characters",
    fallback: inquiryForm.fallback,
    sendingAnnouncement: "Sending your inquiry…",
    checkFields: (n: number) => (n === 1 ? "One field needs your attention." : `${n} fields need your attention.`),
    serviceSelected: (title: string) => `Service selected: ${title}.`,
    startSelected: (title: string) => `Selected: ${title}.`,
  },
  ar: {
    letterhead: "عزيزتي نات،",
    replyNote: "سأرد عبر البريد الإلكتروني",
    start: "طريقة البدء المفضلة",
    startOptions: { call: "حجز مكالمة تعارف مجانية", email: "الرد عبر البريد أولًا" } as Record<string, string>,
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "الهاتف / واتساب",
    company: "اسم الشركة أو العلامة",
    services: "الخدمات التي تهمك",
    chooseAny: "(يمكن اختيار أكثر من خدمة)",
    notSure: "لم أحدد بعد، ساعديني في الاختيار",
    message: "أهداف العمل / وصف المشروع",
    messagePlaceholder: "الهدف المطلوب تحقيقه، والموعد المستهدف، وأي تجارب سابقة.",
    details: "إضافة تفاصيل عن نشاطك",
    detailsHint: inquiryForm.askBudget ? "الموقع والمجال وإنستغرام والميزانية تساعدني على الاستعداد." : "الموقع والمجال وإنستغرام تساعدني على الاستعداد.",
    website: "الموقع الإلكتروني",
    industry: "المجال",
    industryPlaceholder: "مثال: تجميل، أغذية، تدريب، تجارة",
    instagram: "اسم المستخدم على إنستغرام",
    budget: "ميزانية التسويق الشهرية",
    budgetPlaceholder: "اختيار نطاق",
    budgetOptions: Object.fromEntries(inquiryForm.budgetOptions.map((o) => [o.id, o.id === "not-sure" ? "غير محدد بعد" : o.label])) as Record<string, string>,
    optional: "(اختياري)",
    required: "حقول مطلوبة",
    send: "إرسال الاستفسار",
    sending: "جارٍ الإرسال…",
    notSent: "لم يُرسل استفسارك.",
    instagramCta: "المراسلة على إنستغرام",
    newTab: " (يفتح في نافذة جديدة)",
    characters: " حرف",
    fallback: "للتواصل، يرجى مراسلتي عبر إنستغرام.",
    sendingAnnouncement: "جارٍ إرسال استفسارك…",
    checkFields: () => "يرجى مراجعة الحقول المشار إليها.",
    serviceSelected: (title: string) => `تم اختيار الخدمة: ${title}.`,
    startSelected: (title: string) => `تم الاختيار: ${title}.`,
  },
};

export function InquiryForm({ locale = "en" }: { locale?: "en" | "ar" }) {
  const ar = locale === "ar";
  const t = COPY[locale];
  const localizeErrors = (input: Errors): Errors => ar ? Object.fromEntries(Object.entries(input).map(([field, message]) => [field, arabicErrors[message as string] ?? "يرجى مراجعة هذا الحقل."])) : input;
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const serviceName = (serviceId: string) =>
    serviceId === NOT_SURE_ID ? t.notSure : ar ? getCopy("ar").allServices.find((s) => s.id === serviceId)?.title ?? getServiceTitle(serviceId) : getServiceTitle(serviceId);

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  // Brief highlight on the choice a button elsewhere just made.
  const [flash, setFlash] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);
  const inFlight = useRef(false);

  // Spam timing starts when the form mounts (and again after "send another").
  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  function startOver() {
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('[name="fullName"]')?.focus());
    startedAt.current = performance.now();
    setStatus("idle");
  }

  // Buttons elsewhere on the page preset the form: "Inquire" adds a service, call/inquiry buttons pick how to start.
  useEffect(() => {
    function reopen() {
      setStatus((s) => {
        if (s !== "success") return s;
        startedAt.current = performance.now();
        return "idle";
      });
    }
    function onSelect(event: Event) {
      if (inFlight.current) return;
      const serviceId = (event as CustomEvent<string>).detail;
      const title = serviceName(serviceId);
      if (!title) return;
      reopen();
      setValues((v) => ({ ...v, services: toggleService(v.services, serviceId, true) }));
      setErrors((e) => ({ ...e, services: undefined }));
      setAnnouncement(t.serviceSelected(title));
      setFlash(serviceId);
    }
    function onStart(event: Event) {
      if (inFlight.current) return;
      const option = (event as CustomEvent<string>).detail;
      if (!(option in t.startOptions)) return;
      reopen();
      setValues((v) => ({ ...v, start: option }));
      setAnnouncement(t.startSelected(t.startOptions[option]));
      setFlash(`start-${option}`);
    }
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    window.addEventListener(SELECT_START_EVENT, onStart);
    return () => {
      window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
      window.removeEventListener(SELECT_START_EVENT, onStart);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- copy only changes with the locale
  }, [ar]);

  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 1800);
    return () => window.clearTimeout(timer);
  }, [flash]);

  function commit(field: InquiryField, next: Values) {
    setValues(next);
    // Once a field has been checked, keep its message in sync as the user fixes it.
    if (touched[field] || errors[field]) setErrors((e) => ({ ...e, [field]: localizeErrors(validate(next))[field] }));
  }

  function update(field: TextField, value: string) {
    commit(field, { ...values, [field]: value });
  }

  function pickService(serviceId: string, on: boolean) {
    commit("services", { ...values, services: toggleService(values.services, serviceId, on) });
  }

  function blur(field: InquiryField) {
    setTouched((s) => ({ ...s, [field]: true }));
    // Show pasted links in the form they will be sent as.
    const normalize = field === "instagram" ? normalizeInstagram : field === "website" ? normalizeWebsite : null;
    if (normalize && values[field]) {
      const clean = normalize(values[field] as string);
      if (clean !== values[field]) {
        const next = { ...values, [field]: clean };
        setValues(next);
        setErrors((e) => ({ ...e, [field]: localizeErrors(validate(next))[field] }));
        return;
      }
    }
    // Don't nag about an untouched empty field the user simply tabbed past.
    if (isEmpty(values[field]) && !errors[field]) return;
    setErrors((e) => ({ ...e, [field]: localizeErrors(validate(values))[field] }));
  }

  function focusField(field: InquiryField) {
    const form = formRef.current;
    const target =
      form?.querySelector<HTMLElement>(`[name="${field}"]:checked`) ??
      form?.querySelector<HTMLElement>(`[name="${field}"]`);
    target?.focus();
  }

  function showErrors(next: Errors) {
    // Open the details group first if a field inside it needs attention.
    const openDetails = DETAIL_FIELDS.some((f) => next[f]);
    // Render the messages before focusing so aria-describedby is already wired up.
    flushSync(() => {
      setErrors(localizeErrors(next));
      if (openDetails) setDetailsOpen(true);
    });
    const first = FIELD_ORDER.find((f) => next[f]);
    if (first) {
      setAnnouncement(t.checkFields(FIELD_ORDER.filter((f) => next[f]).length));
      focusField(first);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    setServerError(null);
    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length) {
      showErrors(clientErrors);
      return;
    }

    inFlight.current = true;
    setStatus("submitting");
    setAnnouncement(t.sendingAnnouncement);

    // Demo mode (contact.ts): nothing leaves the browser, and the success panel says so.
    if (inquiryForm.mode === "demo") {
      await new Promise((resolve) => setTimeout(resolve, 700));
      inFlight.current = false;
      setValues(EMPTY);
      setErrors({});
      setTouched({});
      setAnnouncement("");
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(inquiryForm.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
          [FILL_MS_FIELD]: Math.round(performance.now() - startedAt.current),
        }),
        // Don't leave the button stuck on "Sending…" if the server never answers.
        signal: AbortSignal.timeout(20_000),
      });

      let data: InquiryResponse | null = null;
      try {
        data = (await res.json()) as InquiryResponse;
      } catch {
        // Non-JSON (proxy error page, crash) — fall through to the generic message.
      }

      if (res.ok && data?.ok) {
        setValues(EMPTY);
        setErrors({});
        setTouched({});
        setDetailsOpen(false);
        setAnnouncement("");
        setStatus("success");
        return;
      }

      setStatus("idle");
      if (data && !data.ok && data.fieldErrors && Object.keys(data.fieldErrors).length) {
        showErrors(data.fieldErrors);
      }
      const message = ar ? "تعذر إرسال الاستفسار. يُرجى المحاولة مرة أخرى أو التواصل معي عبر إنستغرام." : data && !data.ok && data.error ? data.error : GENERIC_ERROR;
      setServerError(message);
      setAnnouncement(message);
    } catch (err) {
      setStatus("idle");
      const message = ar ? "تعذر الاتصال بالخادم. يُرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى." :
        err instanceof DOMException && err.name === "TimeoutError"
          ? "The server took too long to respond. Please try again in a moment."
          : "We couldn't reach the server. Check your connection and try again.";
      setServerError(message);
      setAnnouncement(message);
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return <SuccessPanel onReset={startOver} ar={ar} demo={inquiryForm.mode === "demo"} />;
  }

  const submitting = status === "submitting";
  const described = (field: InquiryField, extra?: string) =>
    [errors[field] ? id(`${field}-error`) : null, extra].filter(Boolean).join(" ") || undefined;

  const errorText = (field: InquiryField) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="mt-2 flex items-start gap-1.5 text-sm text-pink-deep">
        <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
        {errors[field]}
      </p>
    ) : null;

  const optional = <span className="font-normal text-ink-soft">{t.optional}</span>;

  /** A single-line text input with its label and error. */
  const textField = (
    field: TextField,
    text: string,
    props: React.InputHTMLAttributes<HTMLInputElement> & { requiredField?: boolean } = {},
  ) => {
    const { requiredField, className, ...rest } = props;
    return (
      <div>
        <label htmlFor={id(field)} className={label}>
          {text} {requiredField ? <Req ar={ar} /> : optional}
        </label>
        <input
          id={id(field)}
          name={field}
          disabled={submitting}
          type="text"
          aria-required={requiredField || undefined}
          aria-invalid={!!errors[field]}
          aria-describedby={described(field)}
          value={values[field]}
          onChange={(e) => update(field, e.target.value)}
          onBlur={() => blur(field)}
          className={`${control} h-13 px-4 ${className ?? ""}`}
          {...rest}
        />
        {errorText(field)}
      </div>
    );
  };

  return (
    <>
    {/* Letterhead: the visitor's reply opens like a letter. */}
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-ink/10 pb-5">
      <p className="font-display text-2xl leading-none font-light tracking-tight text-ink sm:text-3xl">{t.letterhead}</p>
      <p className="text-sm text-ink-soft">{t.replyNote}</p>
    </div>
    <noscript>
      <style>{`#inquiry form{display:none}`}</style>
      <p className="mb-6 text-base leading-relaxed text-ink-soft">
        {t.fallback}{" "}
        <a href={site.instagram.url} className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4">{site.instagram.handle}</a>
      </p>
    </noscript>
    {/* method/action only matter if someone submits before JS loads: POST keeps personal data out of the URL. */}
    <form
      ref={formRef}
      method="post"
      action={inquiryForm.endpoint}
      noValidate
      onSubmit={onSubmit}
      aria-busy={submitting}
      className="relative space-y-6"
    >
      <p className="sr-only" aria-live="polite" role="status">
        {announcement}
      </p>

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl bg-pink/10 px-4 py-3.5 text-sm leading-relaxed text-ink ring-1 ring-inset ring-pink/40"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-pink-deep" />
          <div>
            <p className="font-medium">{t.notSent}</p>
            <p className="text-ink-soft">{serverError}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-pink-deep"
            >
              {t.instagramCta}
              <span className="sr-only">{t.newTab}</span>
            </a>
          </div>
        </div>
      ) : null}

      {/* Honeypot — invisible to people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("hp")}>Leave this field empty</label>
        <input
          ref={honeypotRef}
          id={id("hp")}
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* How to start: set by "Book a Free Discovery Call" / "Send an Inquiry" buttons too. */}
      <fieldset data-field>
        <legend className={label}>{t.start}</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {inquiryForm.startOptions.map((option) => (
            <label
              key={option.id}
              className={`${chip} rounded-2xl py-3 has-checked:bg-butter ${flash === `start-${option.id}` ? "ring-2 ring-pink-deep shadow-halo" : ""}`}
            >
              <input
                type="radio"
                name="start"
                value={option.id}
                disabled={submitting}
                checked={values.start === option.id}
                onChange={() => update("start", option.id)}
                className="peer sr-only"
              />
              {option.id === "call" ? (
                <CalendarCheck aria-hidden className="size-5 shrink-0 text-ink" />
              ) : (
                <Mail aria-hidden className="size-5 shrink-0 text-ink" />
              )}
              <span className="min-w-0 font-medium break-words">{t.startOptions[option.id]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div data-field className="grid gap-6 sm:grid-cols-2">
        {textField("fullName", t.fullName, { autoComplete: "name", requiredField: true })}
        {textField("email", t.email, {
          type: "email",
          dir: "ltr",
          inputMode: "email",
          autoComplete: "email",
          autoCapitalize: "off",
          spellCheck: false,
          placeholder: "you@example.com",
          requiredField: true,
        })}
      </div>

      <div data-field className="grid gap-6 sm:grid-cols-2">
        {textField("phone", t.phone, { type: "tel", dir: "ltr", inputMode: "tel", autoComplete: "tel", placeholder: "+20 100 123 4567" })}
        {textField("company", t.company, { autoComplete: "organization" })}
      </div>

      {/* Every choice visible at once: one tap on a phone, no dropdown to open. */}
      <div data-field>
        <p id={id("services-legend")} className={label}>
          {t.services} <Req ar={ar} /> <span className="font-normal text-ink-soft">{t.chooseAny}</span>
        </p>
        <div
          role="group"
          aria-labelledby={id("services-legend")}
          aria-describedby={described("services")}
          className="flex flex-wrap gap-2.5"
        >
          {[...services.map((s) => ({ id: s.id, title: serviceName(s.id) ?? s.title, dot: accentDot[s.accent], on: accentChecked[s.accent] })),
            { id: NOT_SURE_ID, title: t.notSure, dot: "bg-transparent ring-1 ring-inset ring-ink/40", on: "has-checked:bg-paper" },
          ].map((choice) => (
            <label
              key={choice.id}
              className={`${chip} ${choice.on} ${flash === choice.id ? "ring-2 ring-pink-deep shadow-halo" : ""}`}
            >
              <input
                type="checkbox"
                name="services"
                disabled={submitting}
                value={choice.id}
                checked={values.services.includes(choice.id)}
                aria-invalid={!!errors.services}
                onChange={(e) => pickService(choice.id, e.target.checked)}
                onBlur={() => blur("services")}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={`grid size-5 shrink-0 place-items-center rounded-[0.4rem] ${choice.dot} transition-transform duration-300 ease-(--ease-out-expo) group-has-checked/chip:scale-110`}
              >
                <Check className="size-3 scale-0 text-ink transition-transform duration-300 ease-(--ease-out-expo) peer-checked:scale-100 group-has-checked/chip:scale-100" strokeWidth={3} />
              </span>
              <span className="min-w-0 break-words">{choice.title}</span>
            </label>
          ))}
        </div>
        {errorText("services")}
      </div>

      <div data-field>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <label htmlFor={id("message")} className="block text-sm font-medium text-ink">
            {t.message} {optional}
          </label>
          <span
            id={id("message-count")}
            className={`text-xs tabular-nums ${
              values.message.length > MESSAGE_MAX ? "font-medium text-pink-deep" : "text-ink-soft"
            }`}
          >
            {values.message.length.toLocaleString("en-US")} / {MESSAGE_MAX.toLocaleString("en-US")}
            <span className="sr-only">{t.characters}</span>
          </span>
        </div>
        <textarea
          id={id("message")}
          name="message"
          disabled={submitting}
          rows={5}
          placeholder={t.messagePlaceholder}
          aria-invalid={!!errors.message}
          aria-describedby={described("message", id("message-count"))}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          className={`${control} block min-h-36 resize-y px-4 py-3.5 leading-relaxed`}
        />
        {errorText("message")}
      </div>

      {/* Optional qualification details, folded away to keep the first impression short. */}
      <details
        data-field
        open={detailsOpen}
        onToggle={(e) => setDetailsOpen((e.currentTarget as HTMLDetailsElement).open)}
        className="group/details rounded-2xl bg-paper/60 ring-1 ring-ink/10"
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 marker:content-none [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block text-sm font-medium text-ink">
              {t.details} {optional}
            </span>
            <span className="mt-0.5 block text-xs text-ink-soft">{t.detailsHint}</span>
          </span>
          <ChevronDown aria-hidden className="size-5 shrink-0 text-pink-deep transition-transform duration-300 group-open/details:rotate-180" />
        </summary>
        <div className="grid gap-6 px-4 pt-2 pb-5 sm:grid-cols-2">
          {textField("website", t.website, {
            type: "url",
            dir: "ltr",
            inputMode: "url",
            autoComplete: "url",
            autoCapitalize: "off",
            spellCheck: false,
            placeholder: "example.com",
          })}
          {textField("businessType", t.industry, { autoComplete: "off", placeholder: t.industryPlaceholder })}
          <div>
            <label htmlFor={id("instagram")} className={label}>
              {t.instagram} {optional}
            </label>
            <div className="relative" dir="ltr">
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base text-ink-soft">
                @
              </span>
              <input
                id={id("instagram")}
                name="instagram"
                disabled={submitting}
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="yourhandle"
                aria-invalid={!!errors.instagram}
                aria-describedby={described("instagram")}
                value={values.instagram}
                onChange={(e) => update("instagram", e.target.value.replace(/^@+/, ""))}
                onBlur={() => blur("instagram")}
                className={`${control} h-13 pr-4 pl-9`}
              />
            </div>
            {errorText("instagram")}
          </div>
          {inquiryForm.askBudget ? (
          <div>
            <label htmlFor={id("budget")} className={label}>
              {t.budget} {optional}
            </label>
            <select
              id={id("budget")}
              name="budget"
              disabled={submitting}
              aria-invalid={!!errors.budget}
              aria-describedby={described("budget")}
              value={values.budget}
              onChange={(e) => update("budget", e.target.value)}
              onBlur={() => blur("budget")}
              className={`${control} h-13 appearance-none bg-[length:1.1rem] bg-[position:right_1rem_center] bg-no-repeat px-4 pr-10 rtl:bg-[position:left_1rem_center] rtl:pr-4 rtl:pl-10 ${values.budget ? "" : "text-ink-soft"}`}
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23c13a68' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
            >
              <option value="">{t.budgetPlaceholder}</option>
              {inquiryForm.budgetOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {t.budgetOptions[o.id]}
                </option>
              ))}
            </select>
            {errorText("budget")}
          </div>
          ) : null}
        </div>
      </details>

      <div data-field className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-soft">
          <span aria-hidden className="text-pink-deep">*</span> {t.required}
        </p>
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
              {t.sending}
            </>
          ) : (
            <>
              {t.send}
              <ArrowRight
                aria-hidden
                className={`size-4 transition-transform duration-300 ease-(--ease-out-quart) ${ar ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
              />
            </>
          )}
        </Button>
      </div>
    </form>
    </>
  );
}

function Req({ ar }: { ar: boolean }) {
  return (
    <>
      <span aria-hidden className="text-pink-deep">
        *
      </span>
      <span className="sr-only">{ar ? "(مطلوب)" : "(required)"}</span>
    </>
  );
}

function SuccessPanel({ onReset, ar, demo }: { onReset: () => void; ar: boolean; demo: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
    // Next frame so the stroke transition plays (instant under reduced motion — see globals.css).
    const raf = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex flex-col items-center py-8 text-center sm:py-12">
      <div
        className={`flex size-20 items-center justify-center rounded-full bg-pink/12 transition-transform duration-700 ease-(--ease-out-expo) ${
          drawn ? "scale-100" : "scale-75"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-10 text-pink-deep">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={drawn ? 0 : 1}
            className="transition-[stroke-dashoffset] delay-150 duration-700 ease-(--ease-out-expo)"
          />
        </svg>
      </div>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 font-display text-2xl font-medium tracking-tight text-ink outline-none sm:text-3xl"
      >
        {demo ? (ar ? "وضع العرض: لم يُرسل أي شيء." : "Demo mode: your inquiry was not sent.") : ar ? "شكرًا لك، تم إرسال استفسارك." : "Thank you, your inquiry is on its way."}
      </h3>
      {demo ? (
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
          {ar
            ? "هذا النموذج في وضع العرض، لذلك لم تصل رسالتك إلى نات. يمكن التواصل عبر إنستغرام."
            : "This form is in preview mode, so nothing reached Nat. Please get in touch on Instagram instead."}
        </p>
      ) : null}
      <p className="mt-3 max-w-sm text-base leading-relaxed text-ink-soft">
        {ar ? "سأرد على بريدك الإلكتروني. يمكنك أيضًا التواصل معي على " : "I'll reply to the email address you shared. Meanwhile, say hello on "}
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-pink-deep"
        >
          {ar ? "إنستغرام" : "Instagram"}
          <span className="sr-only">{ar ? " (يفتح في نافذة جديدة)" : " (opens in a new tab)"}</span>
        </a>
        .
      </p>
      <Button type="button" variant="ghost" onClick={onReset} className="mt-8">
        {ar ? "إرسال استفسار آخر" : "Send another inquiry"}
      </Button>
    </div>
  );
}
