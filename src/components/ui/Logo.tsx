/** The view-cone mark and the wordmark. */
export function Logo({ className = "", tone = "fg" }: { className?: string; tone?: "fg" | "light" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${tone === "light" ? "text-white" : "text-fg"} ${className}`}>
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9.8" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.6" />
        <path d="M12 12 L4.64 3.83 A11 11 0 0 1 19.36 3.83 Z" fill="var(--color-accent)" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      <span className="text-[17px] leading-none font-semibold tracking-[-0.02em]">
        InnoAI Labs <span className="text-fg2">360°</span>
      </span>
    </span>
  );
}
