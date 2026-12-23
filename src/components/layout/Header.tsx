"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT, NAV } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Roll, buttonClass } from "@/components/ui/primitives";
import { getLenis } from "@/lib/motion";

/**
 * Logo, five pages and one button. The bar always stays in place; once the
 * page scrolls it gets a solid, blurred background. On small screens a plain
 * panel slides in from the right with the pages as a simple list.
 */
export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      /* No blur while the menu is open: it would trap the fixed sheet inside the bar. */
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-calm ${solid && !open ? "border-b border-line bg-page/85 backdrop-blur-lg" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="relative z-10 -ml-1 rounded-[8px] px-1 py-1" aria-label="InnoAI Labs, 360° tours: home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="group/roll relative flex items-center gap-2 py-2 text-[15px] leading-5 text-fg"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-accent transition-[opacity,scale] duration-300 ease-calm ${
                        active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                    <Roll>{item.label}</Roll>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <Link href="/contact" className={buttonClass("accent", "!h-11 !px-5 text-[14px] max-sm:hidden")}>
            <Roll>Start a project</Roll>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 items-center gap-3 rounded-full border border-line-strong px-4 text-[14px] text-fg transition-colors duration-300 ease-calm hover:border-fg/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <div key="menu" className="relative z-20 lg:hidden">
            <motion.div
              aria-hidden="true"
              className="fixed inset-0 bg-fg/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="fixed inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col overflow-y-auto bg-page shadow-[-12px_0_40px_rgb(31_26_30/0.12)]"
            >
              <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
                <span className="text-[14px] text-fg2">Menu</span>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition-colors duration-200 hover:bg-raised"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile" className="px-5 py-3">
                <ul>
                  {[{ href: "/", label: "Home" }, ...NAV].map((item) => {
                    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={`flex items-center justify-between rounded-[12px] px-3 py-3.5 text-[17px] leading-6 transition-colors duration-200 ${
                            active ? "bg-accent-soft font-medium text-accent-ink" : "text-fg hover:bg-raised"
                          }`}
                        >
                          {item.label}
                          {active ? <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto flex flex-col gap-3 border-t border-line px-5 pt-5 pb-8">
                <Link href="/contact" onClick={() => setOpen(false)} className={buttonClass("accent", "w-full")}>
                  Start a project
                </Link>
                <a href={`mailto:${CONTACT.email}`} className="text-center text-[14px] text-fg2 hover:text-accent-ink">
                  {CONTACT.email}
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
