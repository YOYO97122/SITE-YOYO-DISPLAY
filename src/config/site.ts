/**
 * YOYO DISPLAY — configuration centrale du site.
 *
 * Tous les liens et contenus factuels sont ici. Règles :
 *  - Un lien de téléchargement à `null` affiche « Bientôt disponible » (bouton désactivé).
 *    Ne renseignez une URL que lorsqu'une version est réellement publiée.
 *  - Une réponse FAQ à `null` affiche un message neutre au lieu d'inventer une réponse.
 *  - La compatibilité ne liste que des appareils réellement testés.
 */

export type DownloadTarget = {
  title: string;
  platform: "mac" | "windows" | "android";
  description: string;
  requirements: string;
  /** URL publique du fichier ou de la fiche store. `null` = pas encore disponible. */
  url: string | null;
  /** Version affichée sous le bouton, uniquement si `url` est renseignée. */
  version: string | null;
  /** Conseil d'installation affiché sous le bouton (apps non signées). */
  installNote?: string;
  cta: string;
};

/**
 * Release GitHub hébergeant les fichiers (limite 2 Go/fichier, contrairement au dépôt).
 * Créer la release avec le tag ci-dessous et y joindre les 3 fichiers de `partage/`.
 */
const release = {
  version: "0.1.0",
  base: "https://github.com/YOYO97122/SITE-YOYO-DISPLAY/releases/download/v0.1.0",
  page: "https://github.com/YOYO97122/SITE-YOYO-DISPLAY/releases/tag/v0.1.0",
};

export type FaqItem = { question: string; answer: string | null };

export const site = {
  name: "YOYO DISPLAY",
  tagline: "Your workspace, expanded.",
  description:
    "YOYO DISPLAY turns your Android tablet into a second screen for your Mac or Windows PC. Install, connect, extend.",
  /** Domaine de production (sans slash final) — utilisé pour le SEO, sitemap et Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://site-yoyo-display.vercel.app",

  /** Page de la release (notes, empreintes SHA-256). */
  releasePage: release.page as string | null,

  /** Adresse de contact. `null` = le lien Contact est masqué. */
  contactEmail: null as string | null,

  nav: [
    { label: "Overview", href: "#overview" },
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Compatibility", href: "#compatibility" },
    { label: "FAQ", href: "#faq" },
  ],

  downloads: {
    mac: {
      title: "YOYO DISPLAY for Mac",
      platform: "mac",
      description:
        "The macOS app creates the extended display and streams it to your tablet. Install it once and it stays out of your way.",
      requirements: "Requires a Mac with Apple silicon and macOS 14 or later.",
      url: `${release.base}/YOYO-DISPLAY-Mac-0.1.0.zip`,
      version: `${release.version} (test build)`,
      installNote:
        "Not yet signed by Apple: unzip, move the app to Applications, then right-click it and choose Open the first time.",
      cta: "Download for Mac",
    },
    windows: {
      title: "YOYO DISPLAY for Windows",
      platform: "windows",
      description:
        "The Windows app adds a real extra display to your PC and streams it to your tablet. Same app, same steps as on Mac.",
      requirements: "Requires Windows 10 or 11, 64-bit.",
      url: `${release.base}/YOYO-DISPLAY-Windows-Setup-0.1.0.exe`,
      version: `${release.version} (test build)`,
      installNote:
        "Not yet signed by Microsoft: if Windows SmartScreen appears, choose More info, then Run anyway.",
      cta: "Download for Windows",
    },
    android: {
      title: "YOYO DISPLAY for Android",
      platform: "android",
      description:
        "The Android app turns your tablet into a crisp second screen for your Mac or PC. Open it, connect, and start working.",
      requirements: "Requires Android 8 or later.",
      url: `${release.base}/YOYO-DISPLAY-Android-0.1.0.apk`,
      version: `${release.version} (test build)`,
      installNote:
        "Install the APK on your tablet and allow installs from unknown sources when Android asks.",
      cta: "Download for Android",
    },
  } satisfies Record<string, DownloadTarget>,

  /** Configuration minimale annoncée (source : partage/LISEZ-MOI.txt de l'app). */
  requirements: {
    mac: "Apple silicon (M1 or later) · macOS 14 or later",
    windows: "Windows 10 or 11 · 64-bit",
    android: "Android 8 or later",
  },

  /** Appareils réellement testés. N'ajoutez rien qui n'a pas été vérifié. */
  compatibility: [
    { name: "MacBook Pro", detail: "Apple M3", kind: "mac" as const },
    { name: "MacBook Pro", detail: "Apple M4", kind: "mac" as const },
    // Source : docs/windows/PHASE3_APP.md — vérifié sur un PC avec GeForce GTX 1650 (AMD/Intel non testés).
    { name: "Windows PC", detail: "NVIDIA GeForce GTX 1650", kind: "pc" as const },
    { name: "Samsung Galaxy Tab", detail: "Android tablet", kind: "tablet" as const },
  ],

  faq: [
    {
      question: "What is YOYO DISPLAY?",
      answer:
        "YOYO DISPLAY turns your Android tablet into an extended display for your computer. Install the app on your Mac or Windows PC, and the companion app on your tablet.",
    },
    {
      question: "How does it work?",
      answer:
        "Install YOYO DISPLAY on your Mac or PC, open the Android app on your tablet and connect the two. Your computer then sees the tablet as an additional screen you can drag windows onto.",
    },
    {
      question: "Which Macs are compatible?",
      answer:
        "YOYO DISPLAY has been tested on MacBook Pro with Apple M3 and Apple M4. Other Macs have not been tested yet.",
    },
    {
      question: "Which Windows PCs are compatible?",
      answer:
        "YOYO DISPLAY for Windows requires Windows 10 or 11 (64-bit). It has been tested on a PC with NVIDIA GeForce GTX 1650 graphics. PCs with AMD or Intel graphics have not been tested yet.",
    },
    {
      question: "Which Android tablets are compatible?",
      answer:
        "YOYO DISPLAY has been tested on Samsung Galaxy Tab. Other Android tablets have not been tested yet.",
    },
    {
      question: "Can I connect using Wi-Fi?",
      answer:
        "Yes. Put your computer and your tablet on the same Wi-Fi network: your computer appears in the tablet app. Tap Connect, then enter the 6-digit code shown on your Mac or PC. A paired tablet reconnects without a code.",
    },
    {
      question: "Can I connect using USB?",
      answer:
        "Yes — and USB gives the lowest latency. Enable USB debugging in the tablet's developer options, plug in the cable, turn on USB connection in the Mac or Windows app, then tap Connect via USB on the tablet.",
    },
    {
      // Source : protocol/PROTOCOL.md (TCP local + Bonjour, ou USB via adb). À confirmer.
      question: "Does it require an Internet connection?",
      answer:
        "The connection itself is local: your computer and tablet talk to each other directly over your Wi-Fi network or a USB cable.",
    },
    // Réponse à compléter dès qu'elle est confirmée :
    { question: "Is there a subscription?", answer: null },
  ] satisfies FaqItem[],

  faqPendingAnswer:
    "We'll publish the details on this with the first public release.",
} as const;
