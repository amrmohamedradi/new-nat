import { z } from "zod";
import { inquiryForm } from "@/data/contact";
import { serviceChoiceIds } from "@/data/services";

// Shared by the client form (instant feedback) and the API route (authoritative).

const instagramPattern = /^[A-Za-z0-9._]{1,30}$/;

/**
 * Accepts what people actually paste: "@handle", "instagram.com/handle",
 * "https://www.instagram.com/handle/?igsh=…" all become "handle".
 */
export function normalizeInstagram(value: string): string {
  const v = value.trim();
  const fromUrl = v.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\/@?([^/?#\s]+)/i);
  return (fromUrl ? fromUrl[1] : v).replace(/^@+/, "");
}

const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

/** "example.com" and "www.example.com/page" become "https://…"; anything else is left for validation. */
export function normalizeWebsite(value: string): string {
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

function isWebsite(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && /\.[a-z]{2,}$/i.test(url.hostname);
  } catch {
    return false;
  }
}

const startIds = inquiryForm.startOptions.map((o) => o.id) as [string, ...string[]];
const budgetIds = inquiryForm.budgetOptions.map((o) => o.id) as [string, ...string[]];

/** Empty string or one of the listed ids (optional select fields). */
const optionalChoice = (ids: [string, ...string[]], message: string) =>
  z.string().trim().refine((v) => v === "" || ids.includes(v), message).optional().default("");

export const inquirySchema = z.object({
  // How the visitor wants to start: a discovery call or an email reply.
  start: z.enum(startIds, { error: "Please choose how you'd like to start." }).optional().default(startIds[0]),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "That name is a little long — 100 characters max."),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phonePattern.test(v), "Please enter a valid phone or WhatsApp number, like +20 100 123 4567.")
    .optional()
    .default(""),
  company: z.string().trim().max(120, "Please keep the company name under 120 characters.").optional().default(""),
  website: z
    .string()
    .trim()
    .max(200, "Please keep the website address under 200 characters.")
    .transform(normalizeWebsite)
    .refine((v) => v === "" || isWebsite(v), "Please enter a valid website address, like example.com.")
    .optional()
    .default(""),
  businessType: z.string().trim().max(120, "Please keep the industry under 120 characters.").optional().default(""),
  budget: optionalChoice(budgetIds, "Please choose a budget from the list."),
  instagram: z
    .string()
    .trim()
    .transform(normalizeInstagram)
    .pipe(
      z
        .string()
        .refine((value) => value === "" || instagramPattern.test(value), "Use letters, numbers, periods or underscores (max 30)."),
    )
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  // One or more services; duplicates collapse.
  services: z
    .array(z.enum(serviceChoiceIds, { error: "Please choose from the listed services." }), {
      error: "Please choose at least one service.",
    })
    .min(1, "Please choose at least one service.")
    .transform((ids) => [...new Set(ids)]),
  message: z.string().trim().max(3000, "Please keep it under 3000 characters.").optional().default(""),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;
export type InquiryField = keyof InquiryInput;

// Spam-protection fields sent alongside the form data (not part of the inquiry).
// Deliberately meaningless name so browser autofill never fills it for real visitors.
export const HONEYPOT_FIELD = "nat_hp_7f3";
// Milliseconds the visitor spent on the form (client-measured duration, so no clock-skew issues).
export const FILL_MS_FIELD = "fillMs";
export const MIN_FILL_MS = 2500;

export type InquiryResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<InquiryField, string>> };
