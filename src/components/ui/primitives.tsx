import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Page width and side padding shared by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

type Variant = "primary" | "secondary" | "quiet" | "accent" | "onImage" | "onImageGhost";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-[15px] font-medium leading-5 transition-[background-color,color,border-color] duration-300 ease-calm whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "h-12 px-6 bg-fg text-page hover:bg-accent hover:text-on-accent",
  accent: "h-12 px-6 bg-accent text-on-accent hover:bg-fg hover:text-page",
  secondary: "h-12 px-6 border border-line-strong text-fg hover:border-fg",
  quiet: "h-10 px-1 text-fg2 hover:text-fg",
  /** For buttons that sit on a photo, a panorama or a cobalt section. */
  onImage: "h-12 px-6 bg-on-image text-ink hover:bg-white",
  onImageGhost: "h-12 px-6 border border-white/40 text-on-image backdrop-blur-md hover:border-white",
};

/**
 * The label rolls up on hover: a copy waits below and slides into place.
 * Only for plain-text labels; screen readers read the label once.
 */
export function Roll({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return <>{children}</>;
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-calm group-hover/btn:-translate-y-full group-hover/roll:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-calm group-hover/btn:translate-y-0 group-hover/roll:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; external?: boolean; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href"
>) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        <Roll>{children}</Roll>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Roll>{children}</Roll>
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

/** A small location label above a page title. Used sparingly, never above every heading. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[14px] leading-5 text-fg2 ${className}`}>{children}</p>;
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  className = "",
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  tone?: "dark" | "paper";
}) {
  return (
    <div className={`max-w-[56rem] ${className}`}>
      {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
      <h2 className={`display-tight text-balance text-[clamp(34px,4.6vw,68px)] ${tone === "paper" ? "text-paper-fg" : "text-fg"}`}>
        {title}
      </h2>
      {intro ? (
        <p className={`mt-6 max-w-[36rem] text-[17px] leading-7 ${tone === "paper" ? "text-paper-fg2" : "text-fg2"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/** An underlined link whose cobalt line draws across on hover. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/link relative inline-flex items-center pb-1 text-[15px] text-fg ${className}`}>
      {children}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-line-strong" />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-calm group-hover/link:scale-x-100"
      />
    </Link>
  );
}
