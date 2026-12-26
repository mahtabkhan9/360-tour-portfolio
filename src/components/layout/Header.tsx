"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { CONTACT, NAV } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/primitives";

/**
 * A plain bar that always stays at the top: logo, pages, the email and one
 * marigold button. It gains a line and a shadow once the page scrolls.
 * On small screens the pages open in a panel from the right.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      /* No blur while the menu is open: backdrop-filter would trap the fixed panel inside the bar. */
      className={`sticky top-0 z-50 border-b transition-[border-color,box-shadow] duration-200 ${open ? "bg-page" : "bg-page/92 backdrop-blur-md"} ${
        scrolled ? "border-line shadow-[0_1px_12px_rgb(27_28_30/0.06)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="-ml-1 rounded-[8px] px-1 py-1" aria-label="InnoAI Labs 360°, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {[{ href: "/", label: "Home" }, ...NAV.filter((n) => n.href !== "/contact")].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-[8px] px-3 py-2 text-[15px] font-medium transition-colors duration-150 ${
                      active ? "text-fg" : "text-fg2 hover:bg-deep hover:text-fg"
                    }`}
                  >
                    {item.label}
                    {active ? <span aria-hidden="true" className="absolute inset-x-3 -bottom-[15px] h-[3px] rounded-full bg-accent" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${CONTACT.email}`}
            title={CONTACT.email}
            className={buttonClass("secondary", "!h-10 gap-2 !px-4 text-[14px] max-lg:hidden")}
          >
            <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
            Email us
          </a>
          <Link href="/contact" className={buttonClass("primary", "!h-10 !px-4 text-[14px] max-sm:hidden")}>
            Get a quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line-strong bg-card px-3 text-[14px] font-medium text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} strokeWidth={1.8} aria-hidden="true" />
            Menu
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <div key="menu" className="relative z-20 lg:hidden">
            <motion.div
              aria-hidden="true"
              className="fixed inset-0 bg-fg/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="fixed inset-y-0 right-0 flex h-dvh w-[min(86vw,360px)] flex-col overflow-y-auto bg-page shadow-[-12px_0_40px_rgb(27_28_30/0.15)]"
            >
              <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5">
                <Logo />
                <button
                  type="button"
                  autoFocus
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-fg hover:bg-deep"
                >
                  <X size={20} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="px-3 py-3">
                <ul>
                  {[{ href: "/", label: "Home" }, ...NAV].map((item) => {
                    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={`flex items-center gap-3 rounded-[10px] px-3 py-3.5 text-[17px] font-medium ${
                            active ? "bg-accent-soft text-fg" : "text-fg2 hover:bg-deep hover:text-fg"
                          }`}
                        >
                          <span aria-hidden="true" className={`h-5 w-[3px] rounded-full ${active ? "bg-accent" : "bg-transparent"}`} />
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-3 border-t border-line px-5 pt-5 pb-8">
                <Link href="/contact" onClick={() => setOpen(false)} className={buttonClass("primary", "w-full")}>
                  Get a quote
                </Link>
                <a href={`mailto:${CONTACT.email}`} className={buttonClass("secondary", "w-full gap-2")}>
                  <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                  Email us
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
