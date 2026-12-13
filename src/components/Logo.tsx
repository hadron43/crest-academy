/** Crest "A" mark — a simplified vector of the academy's signboard logo. Replace with the official logo file when available. */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="23" fill="#fff" />
      <circle cx="24" cy="24" r="23" fill="none" stroke="#43248f" strokeWidth="2" />
      <path d="M24 9 37 35h-5.2L24 18.6 16.2 35H11L24 9Z" fill="#2f8fdb" />
      <path d="M10 30c7-5.5 18-7 28-3.5-9.5-1.2-18.6.8-26 6.5L10 30Z" fill="#e2367f" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-10 shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-plum-800"}`}>
          CREST
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-plum-200" : "text-plum-500"}`}>
          Academy
        </span>
      </span>
    </span>
  );
}
