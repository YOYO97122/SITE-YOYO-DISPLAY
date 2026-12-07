type P = { className?: string };

export const LaptopIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="4" y="5" width="16" height="11" rx="1.5" />
    <path d="M2 19h20" />
  </svg>
);

export const TabletIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M11 16.5h2" />
  </svg>
);

/** Icône générique « bureau macOS » (fenêtre + dock), sans marque déposée. */
export const MacOSIcon = ({ className = "h-12 w-12" }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="mac-ic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5ea2ff" />
        <stop offset="1" stopColor="#7b5cff" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#mac-ic)" />
    <rect x="9" y="12" width="30" height="19" rx="3" fill="#fff" opacity="0.95" />
    <circle cx="13" cy="15.5" r="1.1" fill="#ff5f57" />
    <circle cx="16.5" cy="15.5" r="1.1" fill="#febc2e" />
    <circle cx="20" cy="15.5" r="1.1" fill="#28c840" />
    <rect x="14" y="35" width="20" height="4" rx="2" fill="#fff" opacity="0.7" />
  </svg>
);

/** Icône générique « tablette Android » (robot stylisé simplifié). */
export const AndroidIcon = ({ className = "h-12 w-12" }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="and-ic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3ddc84" />
        <stop offset="1" stopColor="#1a9e5c" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#and-ic)" />
    <path d="M13 30a11 11 0 0 1 22 0z" fill="#fff" />
    <circle cx="19.5" cy="25" r="1.4" fill="#1a9e5c" />
    <circle cx="28.5" cy="25" r="1.4" fill="#1a9e5c" />
    <path d="M16.5 18.5l2.2 3.4M31.5 18.5l-2.2 3.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="13" y="32" width="22" height="3" rx="1.5" fill="#fff" opacity="0.7" />
  </svg>
);

export const ChevronIcon = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

export const ArrowIcon = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const DownloadIcon = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13.5h10" />
  </svg>
);

export const MonitorIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M12 16v3.5M8 20h8" />
  </svg>
);

/** Icône générique « PC Windows » (écran + barre des tâches), sans marque déposée. */
export const WindowsPCIcon = ({ className = "h-12 w-12" }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="win-ic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4cc2ff" />
        <stop offset="1" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#win-ic)" />
    <rect x="9" y="11" width="30" height="20" rx="2.5" fill="#fff" opacity="0.95" />
    <rect x="9" y="27" width="30" height="4" rx="1" fill="#2563eb" opacity="0.35" />
    <rect x="13" y="15" width="12" height="8" rx="1.2" fill="#2563eb" opacity="0.5" />
    <path d="M24 31v4M17 37h14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
  </svg>
);
