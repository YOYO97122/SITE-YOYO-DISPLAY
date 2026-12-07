import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Rendus d'appareils réalistes en CSS (aucune photo ni logo de marque tierce).
 * Les écrans affichent les vraies captures des apps YOYO DISPLAY.
 */

/** Reflet de vitre commun à tous les écrans. */
function Glass() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(118deg,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.04)_28%,transparent_28.5%,transparent_100%)]"
    />
  );
}

/** Mini dock macOS générique (icônes neutres, sans marque). */
function Dock() {
  const tiles = [
    "from-[#5ea2ff] to-[#2563eb]",
    "from-[#ffd36b] to-[#ff9f1c]",
    "from-[#7ee787] to-[#1f9d55]",
    "from-[#ff8fa3] to-[#e5484d]",
    "from-[#c4b5fd] to-[#7c3aed]",
    "from-[#9aa3b5] to-[#4b5563]",
  ];
  return (
    <div className="absolute bottom-[1.6%] left-1/2 z-20 flex h-[5.4%] -translate-x-1/2 items-center gap-[3px] rounded-[10px] bg-white/15 px-[0.6%] ring-1 ring-white/20 backdrop-blur-md">
      {tiles.map((t, i) => (
        <span key={i} className={`aspect-square h-[72%] shrink-0 rounded-[24%] bg-gradient-to-br ${t}`} />
      ))}
      <span className="mx-[2%] h-[70%] w-px bg-white/30" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.jpg" alt="" className="aspect-square h-[72%] shrink-0 rounded-[24%]" />
    </div>
  );
}

type LaptopProps = {
  children?: ReactNode;
  src?: string;
  alt?: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
  /** Fenêtre d'app posée sur le bureau plutôt qu'en plein écran. */
  windowed?: boolean;
};

/** Ordinateur portable type MacBook Pro, gris sidéral, vue de face. */
export function Laptop({
  children,
  src,
  alt = "",
  preload,
  sizes = "(max-width: 768px) 90vw, 60vw",
  className = "",
  windowed = true,
}: LaptopProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Capot : cadre aluminium */}
      <div className="relative mx-auto w-[84%] rounded-t-[3.2%_4.8%] bg-gradient-to-b from-[#3c3d41] via-[#232427] to-[#1a1b1e] p-[0.45%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_50px_90px_-30px_rgba(0,0,0,0.9)]">
        {/* Bordure noire de l'écran */}
        <div className="relative overflow-hidden rounded-t-[2.9%_4.4%] bg-[#050506] px-[1.3%] pb-[1.9%] pt-[1.3%]">
          {/* Encoche + caméra */}
          <div className="absolute left-1/2 top-0 z-40 flex h-[3.4%] w-[10.5%] -translate-x-1/2 items-center justify-center rounded-b-[30%_60%] bg-[#050506]">
            <span className="h-[34%] min-h-[2px] w-auto aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3a5c,#0b0f1a_70%)]" />
          </div>
          <div className="wallpaper relative aspect-[16/10.35] overflow-hidden rounded-[0.7%_0.7%_0.4%_0.4%]">
            {/* Barre des menus */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-[3.3%] items-center gap-[1.2%] bg-black/30 px-[1.6%] backdrop-blur-md">
              <span className="h-[34%] w-[1.2%] rounded-sm bg-white/80" />
              <span className="h-[28%] w-[4%] rounded-sm bg-white/70" />
              <span className="h-[28%] w-[2.6%] rounded-sm bg-white/45" />
              <span className="h-[28%] w-[3%] rounded-sm bg-white/45" />
              <span className="ml-auto h-[28%] w-[6%] rounded-sm bg-white/45" />
            </div>
            {src &&
              (windowed ? (
                <div className="absolute inset-x-[6.5%] bottom-[10%] top-[7.5%] z-10 overflow-hidden rounded-[1%] shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]">
                  <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
                </div>
              ) : (
                <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
              ))}
            {children}
            {windowed && <Dock />}
          </div>
          <Glass />
        </div>
      </div>

      {/* Charnière */}
      <div className="relative mx-auto h-0 w-[84%] bg-gradient-to-b from-[#0c0c0e] to-[#2a2b2f] pb-[0.55%]" />

      {/* Base : clavier vu de face, biseau avant */}
      <div className="relative mx-auto h-0 w-full pb-[2.5%] [clip-path:polygon(0_0,100%_0,98.6%_100%,1.4%_100%)]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#a2a3a8] via-[#44454a] to-[#16171a]" />
        <div className="absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b from-white/50 to-transparent" />
        {/* Encoche d'ouverture */}
        <div className="absolute left-1/2 top-0 h-[42%] w-[13%] -translate-x-1/2 rounded-b-[50%_100%] bg-gradient-to-b from-[#2b2c30] to-[#4a4b50]" />
      </div>

      {/* Pieds + ombre au sol */}
      <div className="relative mx-auto h-0 w-[92%] pb-[0.5%]" aria-hidden="true">
        <span className="absolute left-[8%] top-0 h-full w-[6%] rounded-b-full bg-[#0b0b0c]" />
        <span className="absolute right-[8%] top-0 h-full w-[6%] rounded-b-full bg-[#0b0b0c]" />
      </div>
      <div className="mx-auto -mt-[0.6%] h-[14px] w-[90%] rounded-[50%] bg-black/80 blur-xl" aria-hidden="true" />
    </div>
  );
}

type TabletProps = {
  src: string;
  alt?: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
};

/** Tablette Android 10,4" (format 5:3), cadre métal gris, vue de face en paysage. */
export function Tablet({ src, alt = "", preload, sizes = "(max-width: 768px) 70vw, 40vw", className = "" }: TabletProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Boutons volume / marche sur la tranche supérieure */}
      <div aria-hidden="true" className="absolute -top-[0.7%] right-[9%] flex h-[1.2%] w-[16%] gap-[8%]">
        <span className="h-full flex-[2] rounded-t-full bg-gradient-to-b from-[#7a7b80] to-[#3a3b3f]" />
        <span className="h-full flex-1 rounded-t-full bg-gradient-to-b from-[#7a7b80] to-[#3a3b3f]" />
      </div>
      {/* Cadre métal */}
      <div className="relative rounded-[3.6%/6%] bg-gradient-to-br from-[#8a8b90] via-[#45464b] to-[#26272b] p-[0.55%] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.9)]">
        {/* Vitre noire */}
        <div className="relative overflow-hidden rounded-[3.2%/5.4%] bg-[#060607] p-[3.1%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
          {/* Caméra frontale */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[1.3%] aspect-square w-[0.7%] min-w-[3px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3a5c,#0b0f1a_70%)]"
          />
          <div className="relative aspect-[5/3] overflow-hidden rounded-[0.6%/1%] bg-yd-bg">
            <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
          </div>
          <Glass />
        </div>
      </div>
    </div>
  );
}

/** Écran de bureau pour PC (générique, sans marque) avec barre des tâches centrée. */
export function Monitor({ src, alt = "", sizes = "300px", className = "" }: { src?: string; alt?: string; sizes?: string; className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative rounded-[1.4%/2.4%] bg-gradient-to-b from-[#2c2d31] to-[#151619] px-[0.9%] pb-[2.6%] pt-[0.9%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07),0_40px_70px_-25px_rgba(0,0,0,0.85)]">
        <div className="wallpaper relative aspect-[16/9] overflow-hidden rounded-[0.4%]">
          {src && (
            <div className="absolute inset-x-[8%] bottom-[12%] top-[7%] overflow-hidden rounded-[1%] shadow-[0_16px_40px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)]">
              <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
            </div>
          )}
          {/* Barre des tâches centrée */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex h-[6.5%] items-center justify-center gap-[1%] bg-[#111827]/70 backdrop-blur-md">
            {["bg-[#9aa3b5]", "bg-[#5ea2ff]", "bg-[#ffd36b]", "bg-[#7ee787]", "bg-[#c4b5fd]"].map((c, i) => (
              <span key={i} className={`aspect-square h-[52%] rounded-[22%] ${c}`} />
            ))}
          </div>
          <Glass />
        </div>
        {/* Voyant */}
        <span aria-hidden="true" className="absolute bottom-[1%] left-1/2 h-[0.8%] w-[0.8%] min-h-[2px] min-w-[2px] -translate-x-1/2 rounded-full bg-white/30" />
      </div>
      {/* Pied aluminium */}
      <div className="relative mx-auto h-0 w-[13%] pb-[8%] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f2023] via-[#6c6d72] to-[#9a9ba0]" />
      </div>
      <div className="relative mx-auto h-0 w-[36%] rounded-[40%_40%_12%_12%/60%_60%_40%_40%] bg-gradient-to-b from-[#b5b6bb] to-[#5a5b60] pb-[1.4%] shadow-[0_10px_20px_-6px_rgba(0,0,0,0.7)]" />
    </div>
  );
}
