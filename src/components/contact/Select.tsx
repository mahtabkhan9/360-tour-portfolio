"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
  image?: string;
  /** Shown in the closed field by the compact variant (e.g. "+91"). */
  short?: string;
}

/**
 * A designed dropdown, used for the kind of place and the country code.
 * "rich" options show a picture, a name and one line; "compact" shows the
 * short value in the field and name + hint in the list. Follows the listbox
 * pattern: arrow keys move, Enter or Space picks, Escape closes, typing a
 * letter jumps to it. The value goes with the form through a hidden input.
 */
export function Select({
  name,
  label,
  options,
  placeholder = "Choose one",
  defaultValue = null,
  variant = "rich",
  hideLabel = false,
  submit = "label",
  className = "",
}: {
  name: string;
  label: string;
  options: SelectOption[];
  placeholder?: string;
  defaultValue?: string | null;
  variant?: "rich" | "compact";
  hideLabel?: boolean;
  /** What the hidden input sends: the option's label or its value. */
  submit?: "label" | "value";
  className?: string;
}) {
  const id = useId();
  const compact = variant === "compact";
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | null>(defaultValue);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const selected = options.find((o) => o.value === value) ?? null;

  // Close on a click anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Move focus into the list when it opens, and keep the active option in view.
  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openList() {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  }

  function choose(i: number) {
    setValue(options[i].value);
    setOpen(false);
    button.current?.focus();
  }

  function onButtonKey(e: KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  }

  function onListKey(e: KeyboardEvent) {
    const last = options.length - 1;
    if (e.key === "ArrowDown") setActive((a) => Math.min(last, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
      if (e.key === "Escape") button.current?.focus();
      return;
    } else if (e.key.length === 1) {
      const k = e.key.toLowerCase();
      const from = options.findIndex((o, i) => i > active && o.label.toLowerCase().startsWith(k));
      const i = from >= 0 ? from : options.findIndex((o) => o.label.toLowerCase().startsWith(k));
      if (i >= 0) setActive(i);
      return;
    } else return;
    e.preventDefault();
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <span id={`${id}-label`} className={hideLabel ? "sr-only" : "text-[14px] text-fg"}>
        {label}
      </span>
      <input type="hidden" name={name} value={(submit === "value" ? selected?.value : selected?.label) ?? ""} />
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKey}
        className={`flex w-full items-center gap-3 rounded-[10px] border bg-white text-left ${
          compact ? "h-13 pr-3 pl-4" : "h-14 pr-4 pl-2"
        } ${hideLabel ? "" : "mt-2"} transition-[border-color,box-shadow] duration-200 ease-calm ${
          open ? "border-fg shadow-[0_0_0_4px_rgb(242_179_27/0.35)]" : "border-line-strong hover:border-fg/40"
        }`}
      >
        {compact ? null : <Thumb image={selected?.image} />}
        <span id={`${id}-value`} className={`tabular min-w-0 flex-1 truncate text-[15px] ${selected ? "text-fg" : "text-muted"}`}>
          {(compact ? selected?.short : selected?.label) ?? placeholder}
        </span>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          className={`shrink-0 text-fg2 transition-transform duration-300 ease-calm ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 5 7 9.5 11.5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            ref={list}
            key="list"
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKey}
            data-lenis-prevent
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute top-[calc(100%+8px)] left-0 z-30 max-h-[min(380px,60svh)] ${compact ? "w-[min(300px,80vw)]" : "right-0"} scroll-slim origin-top overflow-y-auto rounded-[16px] border border-line bg-card p-1.5 shadow-[0_24px_48px_-12px_rgb(22_24_28/0.25)] outline-none`}
          >
            {options.map((o, i) => {
              const isSelected = o.value === value;
              const isActive = i === active;
              return (
                <li
                  key={o.value}
                  id={`${id}-opt-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected}
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(i)}
                  className={`flex cursor-pointer items-center gap-3 rounded-[11px] ${compact ? "px-3 py-2.5" : "p-2 pr-3"} transition-colors duration-150 ${
                    isActive ? "bg-raised" : ""
                  }`}
                >
                  {compact ? null : <Thumb image={o.image} size="lg" />}
                  <span className={`min-w-0 flex-1 ${compact ? "flex items-baseline justify-between gap-3" : ""}`}>
                    <span className={`block text-[15px] leading-5 ${isSelected ? "font-semibold text-fg" : "text-fg"}`}>{o.label}</span>
                    {o.hint ? (
                      <span className={`block truncate text-[13px] leading-5 text-fg2 ${compact ? "tabular" : "mt-0.5"}`}>{o.hint}</span>
                    ) : null}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-[background-color,opacity] duration-200 ${
                      isSelected ? "bg-accent text-on-accent opacity-100" : "opacity-0"
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12">
                      <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Thumb({ image, size = "sm" }: { image?: string; size?: "sm" | "lg" }) {
  const box = size === "lg" ? "h-11 w-14 rounded-[8px]" : "h-10 w-12 rounded-[8px]";
  if (!image) {
    return (
      <span aria-hidden="true" className={`flex shrink-0 items-center justify-center bg-raised text-fg2 ${box}`}>
        <svg width="18" height="18" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 12 7.5 4.7A9 9 0 0 1 16.5 4.7Z" fill="currentColor" />
        </svg>
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden bg-raised ${box}`}>
      <Image src={image} alt="" fill sizes="112px" loading="eager" className="object-cover" />
    </span>
  );
}
