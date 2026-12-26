import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Page width and side padding shared by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

type Variant = "primary" | "secondary" | "dark" | "quiet" | "onImage";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] text-[15px] font-semibold leading-5 transition-[background-color,color,border-color,box-shadow] duration-200 ease-calm whitespace-nowrap";

const variants: Record<Variant, string> = {
  /** Marigold: the one call to action on a screen. */
  primary: "h-12 px-5 bg-accent text-on-accent hover:bg-accent-hover shadow-[inset_0_-2px_0_rgb(0_0_0/0.08)]",
  secondary: "h-12 px-5 border border-line-strong bg-card text-fg hover:border-fg",
  dark: "h-12 px-5 bg-fg text-page hover:bg-black",
  quiet: "h-10 px-1 text-fg2 hover:text-fg",
  /** For buttons over a photo or a panorama. */
  onImage: "h-12 px-5 bg-white text-ink hover:bg-white/90",
};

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
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

/** Section heading: a plain title and, if needed, one short paragraph under it. */
export function SectionHead({
  title,
  intro,
  className = "",
  action,
  id,
}: {
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  /** A link shown at the right on wide screens, e.g. "All work". */
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-[42rem]">
        <h2 id={id} className="text-[clamp(30px,3.4vw,44px)] text-fg">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-[36rem] text-[17px] leading-7 text-fg2">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** An underlined text link. The underline turns marigold on hover. */
export function TextLink({ href, children, className = "", external = false }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const cls = `inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg underline decoration-line-strong decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-accent ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** A small rounded label, e.g. "Evening" over a photo or the kind of project on a card. */
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-deep px-2.5 py-1 text-[13px] font-medium leading-4 text-fg2 ${className}`}>
      {children}
    </span>
  );
}

/** The team's college, set a little louder than the text around it (marigold fill, dark text). */
export function SchoolBadge({ school, className = "" }: { school: string; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-[6px] bg-accent px-2 py-0.5 text-[13px] font-bold leading-5 tracking-[0.01em] text-on-accent ${className}`}>
      {school}
    </span>
  );
}

/** A short kicker above a section title on inner pages. Used sparingly. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[14px] font-semibold leading-5 text-accent-ink ${className}`}>{children}</p>;
}
