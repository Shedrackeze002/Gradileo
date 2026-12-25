/** The mark's colours are fixed, so it reads the same in both themes. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="14" fill="#4A36E8" />
      <circle cx="19" cy="21" r="9" fill="none" stroke="#fff" strokeWidth="4.5" />
      <path d="M28 21 V31" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="29.5" cy="10" r="4.5" fill="#FFCB3D" />
    </svg>
  );
}

export function Logo({ compact }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={compact ? 32 : 36} />
      <span className="font-display text-[22px] font-extrabold leading-none tracking-tight text-ink">Gradileo</span>
    </span>
  );
}
