/** The view-cone mark and the wordmark, set wide like the display type. */
export function Logo({ className = "", tone = "fg" }: { className?: string; tone?: "fg" | "light" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${tone === "light" ? "text-on-accent" : "text-fg"} ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.25" />
        <path
          d="M12 12 L5.98 3.4 A10.5 10.5 0 0 1 18.02 3.4 Z"
          fill={tone === "light" ? "currentColor" : "var(--color-accent)"}
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="display-tight text-[17px] leading-none tracking-[-0.02em]">InnoAI Labs 360°</span>
    </span>
  );
}
