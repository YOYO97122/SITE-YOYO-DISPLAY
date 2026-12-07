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
  tagline: "Votre bureau, en plus grand.",
  description:
    "YOYO DISPLAY transforme votre tablette Android en second écran pour votre Mac ou votre PC Windows. Installez, connectez, étendez.",
  /** Domaine de production (sans slash final) — utilisé pour le SEO, sitemap et Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://site-yoyo-display.vercel.app",

  /** Page de la release (notes, empreintes SHA-256). */
  releasePage: release.page as string | null,

  /** Adresse de contact. `null` = le lien Contact est masqué. */
  contactEmail: null as string | null,

  nav: [
    { label: "Présentation", href: "#presentation" },
    { label: "Fonctionnalités", href: "#fonctionnalites" },
    { label: "Fonctionnement", href: "#fonctionnement" },
    { label: "Compatibilité", href: "#compatibilite" },
    { label: "FAQ", href: "#faq" },
  ],

  downloads: {
    mac: {
      title: "YOYO DISPLAY pour Mac",
      platform: "mac",
      description:
        "L'app macOS crée l'écran étendu et l'envoie vers votre tablette. Installez-la une fois, elle se fait oublier.",
      requirements: "Nécessite un Mac Apple silicon et macOS 14 ou plus récent.",
      url: `${release.base}/YOYO-DISPLAY-Mac-0.1.0.zip`,
      version: `${release.version} (version de test)`,
      installNote:
        "Pas encore signée par Apple : décompressez, glissez l'app dans Applications, puis faites clic droit → Ouvrir la première fois.",
      cta: "Télécharger pour Mac",
    },
    windows: {
      title: "YOYO DISPLAY pour Windows",
      platform: "windows",
      description:
        "L'app Windows ajoute un véritable écran supplémentaire à votre PC et l'envoie vers votre tablette. Mêmes étapes que sur Mac.",
      requirements: "Nécessite Windows 10 ou 11, 64 bits.",
      url: `${release.base}/YOYO-DISPLAY-Windows-Setup-0.1.0.exe`,
      version: `${release.version} (version de test)`,
      installNote:
        "Pas encore signée par Microsoft : si Windows SmartScreen s'affiche, choisissez Informations complémentaires, puis Exécuter quand même.",
      cta: "Télécharger pour Windows",
    },
    android: {
      title: "YOYO DISPLAY pour Android",
      platform: "android",
      description:
        "L'app Android fait de votre tablette un second écran net pour votre Mac ou votre PC. Ouvrez-la, connectez-vous, c'est parti.",
      requirements: "Nécessite Android 8 ou plus récent.",
      url: `${release.base}/YOYO-DISPLAY-Android-0.1.0.apk`,
      version: `${release.version} (version de test)`,
      installNote:
        "Installez l'APK sur la tablette et autorisez les sources inconnues si Android le demande.",
      cta: "Télécharger pour Android",
    },
  } satisfies Record<string, DownloadTarget>,

  /** Configuration minimale annoncée (source : partage/LISEZ-MOI.txt de l'app). */
  requirements: {
    mac: "Apple silicon (M1 ou plus récent) · macOS 14 ou plus récent",
    windows: "Windows 10 ou 11 · 64 bits",
    android: "Android 8 ou plus récent",
  },

  /** Appareils réellement testés. N'ajoutez rien qui n'a pas été vérifié. */
  compatibility: [
    { name: "MacBook Pro", detail: "Apple M3", kind: "mac" as const },
    { name: "MacBook Pro", detail: "Apple M4", kind: "mac" as const },
    // Source : docs/windows/PHASE3_APP.md — vérifié sur un PC avec GeForce GTX 1650 (AMD/Intel non testés).
    { name: "PC Windows", detail: "NVIDIA GeForce GTX 1650", kind: "pc" as const },
    { name: "Samsung Galaxy Tab", detail: "Tablette Android", kind: "tablet" as const },
  ],

  faq: [
    {
      question: "Qu'est-ce que YOYO DISPLAY ?",
      answer:
        "YOYO DISPLAY transforme votre tablette Android en écran étendu pour votre ordinateur. Installez l'app sur votre Mac ou votre PC Windows, et l'app compagnon sur votre tablette.",
    },
    {
      question: "Comment ça marche ?",
      answer:
        "Installez YOYO DISPLAY sur votre Mac ou votre PC, ouvrez l'app Android sur la tablette et connectez les deux. Votre ordinateur voit alors la tablette comme un écran supplémentaire sur lequel glisser vos fenêtres.",
    },
    {
      question: "Quels Mac sont compatibles ?",
      answer:
        "YOYO DISPLAY a été testé sur MacBook Pro avec puce Apple M3 et Apple M4. Les autres Mac n'ont pas encore été testés.",
    },
    {
      question: "Quels PC Windows sont compatibles ?",
      answer:
        "YOYO DISPLAY pour Windows nécessite Windows 10 ou 11 (64 bits). Il a été testé sur un PC équipé d'une carte graphique NVIDIA GeForce GTX 1650. Les PC avec carte graphique AMD ou Intel n'ont pas encore été testés.",
    },
    {
      question: "Quelles tablettes Android sont compatibles ?",
      answer:
        "YOYO DISPLAY a été testé sur Samsung Galaxy Tab. Les autres tablettes Android n'ont pas encore été testées.",
    },
    {
      question: "Puis-je me connecter en Wi-Fi ?",
      answer:
        "Oui. Placez l'ordinateur et la tablette sur le même réseau Wi-Fi : l'ordinateur apparaît dans l'app de la tablette. Touchez Connecter, puis saisissez le code à 6 chiffres affiché sur votre Mac ou votre PC. Une tablette déjà appairée se reconnecte sans code.",
    },
    {
      question: "Puis-je me connecter en USB ?",
      answer:
        "Oui, et l'USB offre la latence la plus faible. Activez le débogage USB dans les options pour les développeurs de la tablette, branchez le câble, activez la connexion USB dans l'app Mac ou Windows, puis touchez « Connecter en USB » sur la tablette.",
    },
    {
      // Source : protocol/PROTOCOL.md (TCP local + Bonjour, ou USB via adb). À confirmer.
      question: "Faut-il une connexion Internet ?",
      answer:
        "La connexion elle-même est locale : l'ordinateur et la tablette communiquent directement par votre réseau Wi-Fi ou par un câble USB.",
    },
    // Réponse à compléter dès qu'elle est confirmée :
    { question: "Y a-t-il un abonnement ?", answer: null },
  ] satisfies FaqItem[],

  faqPendingAnswer:
    "Les détails seront publiés avec la première version publique.",
} as const;
