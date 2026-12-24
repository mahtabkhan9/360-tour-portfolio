"use client";

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { SECTORS } from "@/content/offer";
import { CONTACT, whatsappLink } from "@/content/site";
import { buttonClass } from "@/components/ui/primitives";
import { Select } from "./Select";

/**
 * There is no backend yet: sending opens the visitor's email app with the
 * request filled in, and WhatsApp (when a number is set) sends the same text.
 * To receive submissions directly, post `buildMessage()` to a route handler
 * or a form service instead.
 */

/** Shorter names for the picture tiles; the full sector name goes into the message. */
const PLACE_TILES: Record<string, string> = {
  "real-estate": "Sample flat or project",
  hospitality: "Hotel, resort or homestay",
  venues: "Wedding or event venue",
  workspaces: "Office or coworking",
  campuses: "School or college",
  heritage: "Temple, church or heritage",
};

const NEEDS = ["360° tour", "Day and evening", "3D explorer", "On our website", "More than one language"];

const field =
  "mt-2 block w-full rounded-[10px] border border-line-strong bg-white px-4 text-[15px] text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-200 ease-calm hover:border-fg/40 focus:border-fg focus:shadow-[0_0_0_4px_rgb(242_179_27/0.35)] focus:outline-none";

/**
 * Country codes for the phone field. India is preselected because most
 * clients are in Bengaluru; buyers and guests abroad pick theirs, or type
 * a number that starts with its own + code.
 */
const COUNTRIES: [iso: string, name: string, dial: string][] = [
  ["IN", "India", "+91"],
  ["AE", "United Arab Emirates", "+971"],
  ["US", "United States", "+1"],
  ["GB", "United Kingdom", "+44"],
  ["CA", "Canada", "+1"],
  ["AU", "Australia", "+61"],
  ["SG", "Singapore", "+65"],
  ["SA", "Saudi Arabia", "+966"],
  ["QA", "Qatar", "+974"],
  ["KW", "Kuwait", "+965"],
  ["OM", "Oman", "+968"],
  ["BH", "Bahrain", "+973"],
  ["DE", "Germany", "+49"],
  ["FR", "France", "+33"],
  ["IT", "Italy", "+39"],
  ["NL", "Netherlands", "+31"],
  ["IE", "Ireland", "+353"],
  ["NZ", "New Zealand", "+64"],
  ["MY", "Malaysia", "+60"],
  ["HK", "Hong Kong", "+852"],
  ["JP", "Japan", "+81"],
  ["ZA", "South Africa", "+27"],
  ["LK", "Sri Lanka", "+94"],
  ["NP", "Nepal", "+977"],
  ["BD", "Bangladesh", "+880"],
];
const DIAL = Object.fromEntries(COUNTRIES.map(([iso, , dial]) => [iso, dial]));
const COUNTRY_OPTIONS = COUNTRIES.map(([iso, name, dial]) => ({ value: iso, label: name, hint: dial, short: `${iso} ${dial}` }));

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "+91 98765 43210", or the number as typed if it already starts with its own + code. */
function fullPhone(phone: string, iso: string) {
  const p = phone.trim();
  return p.startsWith("+") ? p : `${DIAL[iso] ?? ""} ${p}`.trim();
}

function kindLabel(id: string) {
  if (!id) return "Not said";
  if (id === "other") return "Something else";
  return SECTORS.find((x) => x.id === id)?.name ?? id;
}

/** One numbered part of the form. The two parts are filled in order. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="flex items-center gap-3 text-[18px] font-semibold leading-7 text-fg">
        <span className="tabular flex h-8 w-8 items-center justify-center rounded-full border-2 border-fg bg-accent text-[14px] font-bold text-on-accent">
          {n}
        </span>
        {title}
      </legend>
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");

  function buildMessage(form: HTMLFormElement) {
    const d = new FormData(form);
    const lines = [
      `Name: ${d.get("name")}`,
      d.get("email") ? `Email: ${d.get("email")}` : "",
      d.get("phone") ? `Phone: ${fullPhone(String(d.get("phone")), String(d.get("country")))}` : "",
      `Place: ${d.get("place")}`,
      `Kind of place: ${kindLabel(String(d.get("kind") || ""))}`,
      d.getAll("needs").length ? `Should include: ${d.getAll("needs").join(", ")}` : "",
      d.get("notes") ? `Notes: ${d.get("notes")}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) || "").trim();
    const email = get("email");
    const phone = get("phone");
    if (!get("name") || !get("place")) {
      setError("Add your name and the place.");
      return;
    }
    if (!email && !phone) {
      setError("Add an email or a phone number, so we can reply.");
      return;
    }
    if (email && !EMAIL.test(email)) {
      setError("The email address looks incomplete. Check it, or leave it empty and use your phone.");
      return;
    }
    if (phone) {
      const digits = phone.replace(/\D/g, "");
      if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 6 || digits.length > 15) {
        setError("The phone number looks incomplete. Use digits only, with the country code picked on the left.");
        return;
      }
    }
    setError(null);
    const body = buildMessage(form);
    setMessage(body);
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("360° tour request")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const wa = message ? whatsappLink(message) : null;

  if (sent) {
    return (
      <div className="rounded-[20px] border border-line bg-card p-6 sm:p-8" role="status">
        <h2 className="text-[24px] leading-8 text-fg">Your email app should be open now</h2>
        <p className="mt-3 text-[15px] leading-6 text-fg2">
          The message is written; press send there. If nothing opened, copy it below and send it to{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-fg underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
        <pre className="mt-6 overflow-x-auto rounded-[12px] bg-raised p-4 text-[13px] leading-5 whitespace-pre-wrap text-fg2">
          {message}
        </pre>
        <div className="mt-6 flex flex-wrap gap-3">
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
              Send on WhatsApp instead
            </a>
          ) : null}
          <button type="button" onClick={() => setSent(false)} className={buttonClass("quiet")}>
            Edit the message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[20px] border border-line bg-card p-5 shadow-[0_30px_70px_-40px_rgb(27_28_30/0.35)] sm:p-8 lg:p-10"
    >
      <Step n={1} title="Your place">
        <p className="text-[14px] text-fg">What kind of place is it</p>
        <div role="radiogroup" aria-label="What kind of place is it" className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {SECTORS.map((sec) => (
            <label
              key={sec.id}
              className="group relative cursor-pointer overflow-hidden rounded-[12px] border border-line-strong bg-card transition-[border-color,box-shadow] duration-200 ease-calm hover:border-fg/50 has-[:checked]:border-fg has-[:checked]:shadow-[0_0_0_3px_rgb(242_179_27/0.55)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg"
            >
              <input type="radio" name="kind" value={sec.id} className="peer sr-only" />
              <span className="relative block aspect-[16/9] overflow-hidden bg-raised">
                <Image
                  src={sec.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 200px, 45vw"
                  className="object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.04]"
                />
              </span>
              <span className="block px-3 py-2.5 text-[13px] font-medium leading-[18px] text-fg">{PLACE_TILES[sec.id] ?? sec.name}</span>
              <span className="absolute top-2 right-2 flex h-6 w-6 scale-50 items-center justify-center rounded-full bg-accent text-on-accent opacity-0 shadow-sm ring-2 ring-white transition-[opacity,transform] duration-200 ease-calm peer-checked:scale-100 peer-checked:opacity-100">
                <Check size={14} strokeWidth={3} aria-hidden="true" />
              </span>
            </label>
          ))}
          <label className="group/o col-span-full flex cursor-pointer items-center justify-between gap-3 rounded-[12px] border border-dashed border-line-strong px-4 py-3 text-[14px] font-medium text-fg2 transition-colors duration-200 hover:border-fg/50 has-[:checked]:border-solid has-[:checked]:border-fg has-[:checked]:bg-accent-soft has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg">
            <input type="radio" name="kind" value="other" className="peer sr-only" />
            Something else, I will describe it
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line-strong text-on-accent peer-checked:border-fg peer-checked:bg-accent">
              <Check size={12} strokeWidth={3} aria-hidden="true" className="opacity-0 group-has-[:checked]/o:opacity-100" />
            </span>
          </label>
        </div>

        <label className="mt-6 block">
          <span className="text-[14px] text-fg">The place and its area</span>
          <input name="place" className={`${field} h-13`} placeholder="e.g. Sample flat, tower B, Sarjapur Road" />
        </label>

        <div className="mt-6">
          <p className="text-[14px] text-fg">
            What should the tour include <span className="text-muted">(optional, pick any)</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {NEEDS.map((n) => (
              <label
                key={n}
                className="group/c inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-card px-3.5 py-2 text-[14px] font-medium text-fg2 transition-colors duration-200 select-none hover:border-fg/50 has-[:checked]:border-fg has-[:checked]:bg-fg has-[:checked]:text-page has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg"
              >
                <input type="checkbox" name="needs" value={n} className="peer sr-only" />
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent">
                  <Check size={10} strokeWidth={3.5} aria-hidden="true" className="opacity-0 group-has-[:checked]/c:opacity-100" />
                </span>
                {n}
              </label>
            ))}
          </div>
        </div>
      </Step>

      <div className="my-9 border-t border-line" />

      <Step n={2} title="How we reach you">
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="text-[14px] text-fg">Your name</span>
            <input name="name" autoComplete="name" className={`${field} h-13`} placeholder="Priya Rao" />
          </label>
          <label className="block">
            <span className="text-[14px] text-fg">Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              className={`${field} h-13`}
              placeholder="name@company.in"
            />
          </label>
          <div>
            <label htmlFor="contact-phone" className="text-[14px] text-fg">
              Phone
            </label>
            <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <Select
                name="country"
                label="Country code"
                hideLabel
                variant="compact"
                submit="value"
                defaultValue="IN"
                options={COUNTRY_OPTIONS}
                className="w-[128px]"
              />
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                maxLength={20}
                className={`${field} !mt-0 h-13`}
                placeholder="Phone number"
              />
            </div>
          </div>
          <p className="-mt-3 text-[13px] leading-5 text-muted sm:col-span-2">One of the two is enough. We reply the way you prefer, from anywhere in the world.</p>
          <label className="block sm:col-span-2">
            <span className="text-[14px] text-fg">
              Anything else <span className="text-muted">(optional)</span>
            </span>
            <textarea
              name="notes"
              rows={4}
              className={`${field} resize-none py-3 leading-6`}
              placeholder="Roughly how many rooms or spaces, who should see the tour, when you would like it live"
            />
          </label>
        </div>
      </Step>
      {error ? (
        <p role="alert" className="mt-5 rounded-[10px] bg-[#c42b2b]/8 px-4 py-3 text-[14px] text-[#b02525]">
          {error}
        </p>
      ) : null}
      <div className="mt-9 flex flex-col-reverse gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-5 text-muted">We only use your details to reply to you.</p>
        <button type="submit" className={buttonClass("primary", "h-13 px-7 text-[16px]")}>
          Send the request
        </button>
      </div>
    </form>
  );
}
