// Consistent 1.4px line icons for service promises and empty states.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function LineIcon({ kind, className = 'h-7 w-7' }: { kind: 'truck' | 'silk' | 'exchange' | 'lock' | 'bag' | 'heart' | 'chat'; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden {...S}>
      {kind === 'truck' && <><path d="M3 9h16v13H3z" /><path d="M19 13h6l4 5v4H19" /><circle cx="9" cy="24" r="2.5" /><circle cx="24" cy="24" r="2.5" /></>}
      {kind === 'silk' && <><path d="M5 26c6-2 8-8 8-14 0-3 2-6 6-6s6 3 6 6c0 6-4 12-14 14" /><path d="M13 12c3 0 6 2 7 5" /><path d="M5 26h22" /></>}
      {kind === 'exchange' && <><path d="M6 12h18l-4-4" /><path d="M26 20H8l4 4" /></>}
      {kind === 'lock' && <><rect x="7" y="14" width="18" height="13" rx="1" /><path d="M11 14v-4a5 5 0 0 1 10 0v4" /><path d="M16 19v3" /></>}
      {kind === 'bag' && <><path d="M6 11h20l-1.5 17h-17L6 11Z" /><path d="M11 11V9a5 5 0 0 1 10 0v2" /></>}
      {kind === 'heart' && <path d="M16 27s-10-6-12-12.5A6.3 6.3 0 0 1 16 9a6.3 6.3 0 0 1 12 5.5C26 21 16 27 16 27Z" />}
      {kind === 'chat' && <><path d="M5 7h22v15H13l-6 5v-5H5z" /><path d="M10 13h12M10 17h8" /></>}
    </svg>
  );
}

/** Empty state: line icon in a thin circle — quiet, not cartoonish. */
export function EmptyMark({ kind = 'bag' }: { kind?: 'bag' | 'heart' }) {
  return (
    <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-line text-gold-deep">
      <LineIcon kind={kind} className="h-9 w-9" />
    </div>
  );
}
