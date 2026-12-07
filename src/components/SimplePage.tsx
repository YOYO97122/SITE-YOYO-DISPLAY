import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

export function SimplePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="bg-black text-yd-text">
        <div className="mx-auto flex h-12 max-w-[1080px] items-center px-5 md:h-[52px]">
          <Link href="/" aria-label="YOYO DISPLAY — accueil">
            <Logo />
          </Link>
        </div>
      </header>
      <main id="main" className="bg-white px-6 py-20 text-ink md:py-28">
        <article className="mx-auto max-w-[720px]">
          <h1 className="text-[40px] font-semibold tracking-[-0.02em] md:text-[56px]">{title}</h1>
          <div className="mt-8 space-y-5 text-[17px] leading-[1.6] text-mute">{children}</div>
          <Link href="/" className="mt-12 inline-block text-[17px] text-accent-strong hover:underline">
            ‹ Retour à YOYO DISPLAY
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
