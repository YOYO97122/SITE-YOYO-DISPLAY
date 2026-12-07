import Image from "next/image";
import { site } from "@/config/site";
import { Laptop, Monitor, Tablet } from "./Devices";
import { LaptopIcon, MonitorIcon, TabletIcon } from "./Icons";
import { Reveal } from "./Reveal";

/* ------------------------------------------------------------------ */
/* Présentation                                                        */
/* ------------------------------------------------------------------ */

export function Overview() {
  return (
    <section id="presentation" className="relative bg-black px-6 py-24 text-yd-text md:py-40">
      <div className="mx-auto max-w-[980px] text-center">
        <Reveal>
          <p className="text-[17px] font-semibold text-accent">Présentation</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-3 text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">
            Un ordinateur. Une tablette.
            <br />
            <span className="text-yd-text-2">Un bureau plus grand.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[640px] text-pretty text-[17px] leading-[1.5] text-yd-text-2 md:text-[21px]">
            YOYO DISPLAY fait de votre tablette Android un vrai prolongement de votre Mac ou de votre PC Windows. Glissez-y une fenêtre,
            gardez vos notes ou votre musique à côté de votre travail, et donnez à chaque app la place qu&apos;elle mérite.
          </p>
        </Reveal>
      </div>

      <Reveal y={60} className="mx-auto mt-16 max-w-[1100px] md:mt-24">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-[8%] -z-0 rounded-[40%] bg-[radial-gradient(closest-side,rgba(58,123,255,0.35),transparent)] blur-3xl"
          />
          <Tablet
            src="/images/tablet-screen.png"
            alt="Bureau étendu sur une tablette avec des fenêtres Notes et Musique, connectée en USB"
            sizes="(max-width: 1100px) 92vw, 1100px"
            className="relative"
          />
        </div>
        <p className="mt-6 text-center text-[14px] text-yd-text-3">
          Votre tablette devient un véritable écran : les fenêtres s&apos;y déplacent comme sur n&apos;importe quel autre moniteur.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Fonctionnalités (uniquement ce que fait la version 0.1.0)           */
/* ------------------------------------------------------------------ */

const features = [
  {
    title: "Sans fil, sur votre réseau.",
    body: "Sur le même Wi-Fi, votre Mac ou votre PC apparaît tout seul sur la tablette. Touchez Connecter, c'est tout.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0" />
        <circle cx="12" cy="19.2" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "L'USB pour une latence minimale.",
    body: "Branchez un câble quand chaque milliseconde compte. La connexion passe en USB pour un affichage le plus réactif possible.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v15M12 3l-2.2 2.8M12 3l2.2 2.8M12 14l-4.5-2.5V9M12 12.5l4.5-2.5V8" />
        <circle cx="12" cy="19.5" r="1.6" />
        <circle cx="7.5" cy="8" r="1" fill="currentColor" stroke="none" />
        <rect x="15.5" y="6.5" width="2" height="2" rx="0.4" />
      </svg>
    ),
  },
  {
    title: "Appairée une fois. De confiance ensuite.",
    body: "Saisissez le code à 6 chiffres affiché sur l'ordinateur la première fois. Ensuite, la tablette se reconnecte sans code.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
        <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Exactement où vous voulez.",
    body: "À gauche, à droite, au-dessus ou en dessous : choisissez où se place la tablette par rapport à votre écran.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="11" height="8" rx="1.5" />
        <rect x="16" y="9" width="5.5" height="7" rx="1.2" />
        <path d="M8.5 3.5v2M8.5 16.5v3M1 11h1" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="relative bg-yd-night px-6 py-24 text-yd-text md:py-36">
      <div className="mx-auto max-w-[1080px]">
        <Reveal>
          <p className="text-[17px] font-semibold text-accent">Fonctionnalités</p>
          <h2 className="mt-3 max-w-[720px] text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">
            Simple par nature. <span className="text-yd-text-2">Puissant à l&apos;usage.</span>
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 md:gap-5">
          {features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={0.06 * i}>
              <div className="group h-full rounded-[28px] border border-white/[0.06] bg-yd-surface p-8 transition-[transform,border-color,background-color] duration-300 ease-yd hover:-translate-y-1 hover:border-accent/30 hover:bg-[#1a1e27] md:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/25 to-brand-blue/25 text-accent ring-1 ring-white/[0.06]">
                  {f.icon}
                </span>
                <h3 className="mt-6 text-[22px] font-semibold leading-tight tracking-[-0.01em] md:text-[26px]">{f.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-yd-text-2 md:text-[17px]">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Deux apps natives */}
        <Reveal delay={0.1} className="mt-5">
          <div className="grid overflow-hidden rounded-[28px] border border-white/[0.06] bg-yd-surface md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.01em] md:text-[32px]">
                Une app, partout. <span className="text-gradient">Une seule expérience.</span>
              </h3>
              <p className="mt-4 text-[16px] leading-[1.55] text-yd-text-2 md:text-[17px]">
                Les apps natives pour macOS et Windows créent l&apos;écran supplémentaire. L&apos;app Android l&apos;affiche sur votre tablette.
                Même look, mêmes mots, mêmes étapes partout.
              </p>
            </div>
            <div className="relative min-h-[240px] bg-gradient-to-br from-[#191a3a] to-yd-bg md:min-h-[320px]">
              <div className="absolute bottom-0 left-6 right-0 top-6 overflow-hidden rounded-tl-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10 md:left-10 md:top-10">
                <Image
                  src="/images/mac-real.png"
                  alt="La vraie app YOYO DISPLAY pour Mac, en attente d'une tablette avec un code d'appairage à 6 chiffres"
                  fill
                  sizes="(max-width: 768px) 100vw, 540px"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Compatibilité — seulement les appareils testés                      */
/* ------------------------------------------------------------------ */

function MiniLaptop({ chip }: { chip: string }) {
  return (
    <div className="relative mx-auto w-[82%]">
      <Laptop src="/images/mac-real.png" alt="" sizes="300px" />
      <span className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 px-3 py-1 text-[12px] font-semibold tracking-wide text-white ring-1 ring-white/15 backdrop-blur">
        {chip}
      </span>
    </div>
  );
}

export function Compatibility() {
  return (
    <section id="compatibilite" className="bg-paper px-6 py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1080px]">
        <Reveal className="text-center">
          <p className="text-[17px] font-semibold text-accent-strong">Compatibilité</p>
          <h2 className="mt-3 text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">
            Testé sur les appareils <br className="hidden sm:block" />
            que vous utilisez.
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-pretty text-[17px] leading-[1.5] text-mute md:text-[19px]">
            Chaque appareil ci-dessous a été testé avec YOYO DISPLAY. Nous ne listons que ce que nous avons vérifié.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {site.compatibility.map((d, i) => (
            <Reveal as="li" key={`${d.name}-${d.detail}`} delay={0.08 * i}>
              <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_2px_24px_-12px_rgba(0,0,0,0.15)] transition-[transform,box-shadow] duration-300 ease-yd hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)]">
                <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-b from-[#16182a] to-[#0b0c1a] px-6 pt-6">
                  {d.kind === "mac" ? (
                    <MiniLaptop chip={d.detail} />
                  ) : d.kind === "pc" ? (
                    <div className="w-[80%]">
                      <Monitor />
                    </div>
                  ) : (
                    <div className="w-[86%]">
                      <Tablet src="/images/tablet-app.png" alt="" sizes="300px" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col-reverse items-start gap-3 p-6">
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{d.name}</h3>
                    <p className="mt-1 text-[15px] text-mute">{d.detail}</p>
                  </div>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e7f8ef] px-2.5 py-1 text-[12px] font-semibold text-[#137a45]">
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.5 6.2l2.3 2.3 4.7-5" />
                    </svg>
                    Testé
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <dl className="mx-auto mt-12 grid max-w-[1000px] gap-4 text-[15px] md:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl bg-white/70 p-5 ring-1 ring-black/[0.05]">
              <LaptopIcon className="mt-0.5 h-5 w-5 shrink-0 text-mute" />
              <div>
                <dt className="font-semibold">Configuration Mac</dt>
                <dd className="mt-0.5 text-mute">{site.requirements.mac}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white/70 p-5 ring-1 ring-black/[0.05]">
              <MonitorIcon className="mt-0.5 h-5 w-5 shrink-0 text-mute" />
              <div>
                <dt className="font-semibold">Configuration Windows</dt>
                <dd className="mt-0.5 text-mute">{site.requirements.windows}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white/70 p-5 ring-1 ring-black/[0.05]">
              <TabletIcon className="mt-0.5 h-5 w-5 shrink-0 text-mute" />
              <div>
                <dt className="font-semibold">Configuration tablette</dt>
                <dd className="mt-0.5 text-mute">{site.requirements.android}</dd>
              </div>
            </div>
          </dl>
          <p className="mt-6 text-center text-[13px] text-mute">
            Les autres modèles, dont les PC avec carte graphique AMD ou Intel, n&apos;ont pas encore été testés. Cette liste s&apos;allonge à mesure que nous vérifions de nouveaux appareils.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Comment ça marche                                                   */
/* ------------------------------------------------------------------ */

function InstallIllustration() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="absolute inset-x-[12%] bottom-[16%] h-[22%] rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur" />
      <div className="relative -mt-6 flex flex-col items-center">
        <Image
          src="/images/logo.jpg"
          alt=""
          width={112}
          height={112}
          className="h-24 w-24 rounded-[24px] shadow-[0_20px_40px_-10px_rgba(139,61,255,0.6)] transition-transform duration-500 ease-yd group-hover:-translate-y-2 md:h-28 md:w-28 md:rounded-[26px]"
        />
        <svg viewBox="0 0 24 24" className="mt-4 h-5 w-5 text-yd-text-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v13M6.5 11.5L12 17l5.5-5.5" />
        </svg>
        <span className="mt-3 rounded-lg bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-yd-text-2 ring-1 ring-white/10">
          Applications
        </span>
      </div>
    </div>
  );
}

const steps = [
  {
    n: "01",
    title: "Installez",
    text: "Installez YOYO DISPLAY sur votre Mac ou votre PC Windows.",
    art: <InstallIllustration />,
  },
  {
    n: "02",
    title: "Connectez",
    text: "Ouvrez l'application Android et connectez vos appareils.",
    art: (
      <div className="flex h-full items-center justify-center px-6">
        <div className="w-full max-w-[360px] transition-transform duration-500 ease-yd group-hover:-translate-y-1">
          <Tablet src="/images/tablet-app.png" alt="La vraie app Android YOYO DISPLAY listant les Mac trouvés en Wi-Fi, avec la connexion USB et l'adresse manuelle" sizes="360px" />
        </div>
      </div>
    ),
  },
  {
    n: "03",
    title: "Étendez",
    text: "Profitez de votre espace de travail agrandi.",
    art: (
      <div className="relative flex h-full items-center justify-center px-4">
        <div className="relative w-full max-w-[380px] transition-transform duration-500 ease-yd group-hover:-translate-y-1">
          <div className="w-[78%]">
            <Laptop src="/images/mac-real.png" alt="" sizes="300px" />
          </div>
          <div className="absolute bottom-[10%] right-0 w-[46%]">
            <Tablet src="/images/tablet-screen.png" alt="" sizes="180px" />
          </div>
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="fonctionnement" className="bg-black px-6 py-24 text-yd-text md:py-36">
      <div className="mx-auto max-w-[1080px]">
        <Reveal className="text-center">
          <p className="text-[17px] font-semibold text-accent">Fonctionnement</p>
          <h2 className="mt-3 text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">
            Trois étapes. <span className="text-yd-text-2">C&apos;est tout.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={0.1 * i}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.06] bg-yd-surface transition-[border-color] duration-300 hover:border-white/15">
                <div className="relative aspect-[4/3] bg-[radial-gradient(120%_90%_at_50%_0%,rgba(139,61,255,0.22),transparent_60%),radial-gradient(90%_80%_at_100%_100%,rgba(58,123,255,0.18),transparent_60%)]">
                  {s.art}
                </div>
                <div className="p-7 md:p-8">
                  <p className="font-mono text-[13px] font-medium tracking-wider text-accent">{s.n}</p>
                  <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.01em] md:text-[28px]">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.5] text-yd-text-2 md:text-[17px]">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
