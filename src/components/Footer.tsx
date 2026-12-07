import Link from "next/link";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  const product = [
    { label: "Présentation", href: "/#presentation" },
    { label: "Fonctionnalités", href: "/#fonctionnalites" },
    { label: "Téléchargements", href: "/#telechargement" },
    { label: "Compatibilité", href: "/#compatibilite" },
  ];
  const company = [
    ...(site.contactEmail ? [{ label: "Contact", href: `mailto:${site.contactEmail}` }] : []),
    { label: "Confidentialité", href: "/privacy" },
    { label: "Mentions légales", href: "/legal" },
  ];

  return (
    <footer className="bg-paper px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-16 text-ink">
      <div className="mx-auto max-w-[1080px]">
        <div className="grid gap-10 border-b border-black/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="YOYO DISPLAY — accueil" className="inline-block text-ink">
              <Logo size={30} />
            </Link>
            <p className="mt-4 max-w-[320px] text-[14px] leading-[1.55] text-mute">{site.description}</p>
          </div>
          <nav aria-label="Produit">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink">Produit</h2>
            <ul className="mt-4 space-y-3">
              {product.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[14px] text-mute transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="À propos">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink">À propos</h2>
            <ul className="mt-4 space-y-3">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[14px] text-mute transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-[13px] text-mute md:flex-row md:items-center md:justify-between">
          <p className="text-[15px] font-semibold text-ink">
            YOYO DISPLAY. <span className="text-gradient-dark">Votre bureau, en plus grand.</span>
          </p>
          <p>© 2026 YOYO DISPLAY. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
