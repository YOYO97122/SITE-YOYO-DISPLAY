import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Rendus d'appareils en CSS (aucune photo de marque tierce).
 * Les écrans affichent les maquettes officielles YOYO DISPLAY (design-preview/maquettes).
 */

type LaptopProps = {
  children?: ReactNode;
  src?: string;
  alt?: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
  /** Fenêtre d'app posée sur le fond d'écran plutôt qu'en plein écran. */
  windowed?: boolean;
};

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
      {/* Écran */}
      <div className="relative mx-auto w-[86%] rounded-t-[2.2%_3.4%] bg-gradient-to-b from-[#3a3b40] to-[#1d1e22] p-[0.6%] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="relative overflow-hidden rounded-t-[1.6%_2.5%] bg-black p-[1.6%] pb-[2.2%]">
          {/* Encoche caméra */}
          <div className="absolute left-1/2 top-0 z-20 h-[3.2%] w-[11%] -translate-x-1/2 rounded-b-[40%] bg-black" />
          <div className="wallpaper relative aspect-[16/10.3] overflow-hidden rounded-[0.6%]">
            {/* Barre des menus */}
            <div className="absolute inset-x-0 top-0 z-10 h-[3.2%] bg-black/25 backdrop-blur-sm" />
            {src &&
              (windowed ? (
                <div className="absolute inset-x-[7%] bottom-[7%] top-[9%] overflow-hidden rounded-[1.2%] shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
                  <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
                </div>
              ) : (
                <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
              ))}
            {children}
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="relative mx-auto h-0 w-full pb-[2.6%]">
        <div className="absolute inset-0 rounded-b-[45%_100%] bg-gradient-to-b from-[#6b6c72] via-[#2f3035] to-[#151619]" />
        <div className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-[60%] bg-[#1a1b1f]" />
        <div className="absolute inset-x-[2%] top-0 h-px bg-white/25" />
      </div>
      {/* Ombre au sol */}
      <div className="mx-auto mt-[1%] h-[10px] w-[80%] rounded-[50%] bg-black/70 blur-xl" aria-hidden="true" />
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

export function Tablet({ src, alt = "", preload, sizes = "(max-width: 768px) 70vw, 40vw", className = "" }: TabletProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative rounded-[4.2%/7%] bg-gradient-to-br from-[#4a4b52] via-[#2a2b30] to-[#18191d] p-[0.5%] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)]">
        <div className="relative rounded-[3.9%/6.5%] bg-[#0a0a0c] p-[3%]">
          {/* Caméra frontale */}
          <div className="absolute left-1/2 top-[1.4%] h-[1.1%] w-[0.65%] min-h-[3px] min-w-[3px] -translate-x-1/2 rounded-full bg-[#1c2333]" />
          <div className="relative aspect-[5/3] overflow-hidden rounded-[1.2%/2%] bg-yd-bg">
            <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Écran de bureau générique (PC Windows), sans marque. */
export function Monitor({ src, alt = "", sizes = "300px", className = "" }: { src?: string; alt?: string; sizes?: string; className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative rounded-[1.6%/2.6%] bg-gradient-to-b from-[#34353b] to-[#18191d] p-[1.4%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
        <div className="wallpaper relative aspect-[16/9] overflow-hidden rounded-[0.6%]">
          <div className="absolute inset-x-0 bottom-0 z-10 h-[5%] bg-black/45 backdrop-blur-sm" />
          {src && (
            <div className="absolute inset-x-[8%] bottom-[11%] top-[8%] overflow-hidden rounded-[1.2%] shadow-[0_16px_40px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
              <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
            </div>
          )}
        </div>
      </div>
      {/* Pied */}
      <div className="mx-auto h-0 w-[12%] bg-gradient-to-b from-[#2a2b30] to-[#4a4b52] pb-[9%]" />
      <div className="mx-auto h-0 w-[34%] rounded-t-[30%] bg-gradient-to-b from-[#55565c] to-[#2a2b30] pb-[1.6%]" />
    </div>
  );
}
