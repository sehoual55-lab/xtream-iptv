import { cn } from "@/lib/utils";

/* Xtream IPTV logo: a red TV with antenna and a play button. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-10 w-10 drop-shadow-[0_6px_18px_rgba(229,9,20,0.45)]", className)}>
      <defs>
        <linearGradient id="xt-logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4d57" />
          <stop offset="0.55" stopColor="#e50914" />
          <stop offset="1" stopColor="#a10710" />
        </linearGradient>
      </defs>
      <path d="M22 5l10 10 10-10" stroke="#e50914" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="3" y="15" width="58" height="42" rx="11" fill="url(#xt-logo-g)" />
      <rect x="3" y="15" width="58" height="42" rx="11" fill="none" stroke="#fff" strokeOpacity="0.14" />
      <path d="M27 26.5v17l13.5-8.5z" fill="#fff" strokeLinejoin="round" />
    </svg>
  );
}
