"use client";

import { useState, type FormEvent } from "react";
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

const PLACE_OPTIONS = [
  ...SECTORS.map((s) => ({ value: s.id, label: s.name, hint: s.short, image: s.image })),
  { value: "other", label: "Something else", hint: "Tell us about it in the notes below" },
];

const field =
  "mt-2 block w-full rounded-[12px] border border-line-strong bg-white px-4 text-[15px] text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-200 ease-calm hover:border-fg/40 focus:border-accent focus:shadow-[0_0_0_4px_rgb(91_34_69/0.18)] focus:outline-none";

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
      `Kind of place: ${d.get("kind") || "Not said"}`,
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
        <h2 className="text-balance display-tight text-[24px] leading-8 text-fg">Your email app should be open now</h2>
        <p className="mt-3 text-[15px] leading-6 text-fg2">
          The message is written; press send there. If nothing opened, copy it below and send it to{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-fg underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
        <pre className="mt-6 overflow-x-auto rounded-[12px] bg-raised p-4 font-mono text-[13px] leading-5 whitespace-pre-wrap text-fg2">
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
    <form onSubmit={onSubmit} noValidate className="rounded-[24px] border border-line bg-card p-6 shadow-[0_1px_2px_rgb(22_24_28/0.04)] sm:p-9">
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
          <span className="text-[14px] text-fg">The place and its area</span>
          <input name="place" className={`${field} h-13`} placeholder="e.g. Sample flat, tower B, Sarjapur Road" />
        </label>
        <div className="sm:col-span-2">
          <Select name="kind" label="What kind of place is it" options={PLACE_OPTIONS} />
        </div>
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
      {error ? (
        <p role="alert" className="mt-5 rounded-[10px] bg-[#c42b2b]/8 px-4 py-3 text-[14px] text-[#b02525]">
          {error}
        </p>
      ) : null}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-5 text-muted">We only use your details to reply to you.</p>
        <button type="submit" className={buttonClass("accent")}>
          Send the request
        </button>
      </div>
    </form>
  );
}
