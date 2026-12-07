import { site, type DownloadTarget } from "@/config/site";
import { AndroidIcon, DownloadIcon, MacOSIcon, WindowsPCIcon } from "./Icons";
import { Reveal } from "./Reveal";

function DownloadCard({ target }: { target: DownloadTarget }) {
  const available = Boolean(target.url);
  const Icon = { mac: MacOSIcon, windows: WindowsPCIcon, android: AndroidIcon }[target.platform];

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-yd-surface to-yd-bg p-8 text-center transition-[border-color,transform] duration-300 ease-yd hover:-translate-y-1 hover:border-white/15 md:p-12 lg:px-8 lg:py-10">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-1/2 h-56 w-[80%] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          { mac: "bg-brand-violet/30", windows: "bg-[#4cc2ff]/20", android: "bg-[#3ddc84]/20" }[target.platform]
        } opacity-70`}
      />
      <Icon className="relative mx-auto h-16 w-16 md:h-20 md:w-20" />
      <h3 className="relative mt-6 text-balance text-[24px] font-semibold tracking-[-0.01em] md:text-[28px] lg:text-[24px]">{target.title}</h3>
      <p className="relative mx-auto mt-3 max-w-[400px] flex-1 text-[16px] leading-[1.55] text-yd-text-2 md:text-[17px]">
        {target.description}
      </p>

      <div className="relative mt-8">
        {available ? (
          <a
            href={target.url!}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-strong px-7 text-[17px] font-medium text-white shadow-[0_8px_30px_-8px_rgba(58,104,224,0.8)] transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.97]"
            rel="noopener"
          >
            <DownloadIcon className="h-4 w-4" />
            {target.cta}
          </a>
        ) : (
          <span
            role="button"
            aria-disabled="true"
            className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full bg-white/[0.06] px-7 text-[17px] font-medium text-yd-text-3 ring-1 ring-white/10"
          >
            Bientôt disponible
          </span>
        )}
        <p className="mt-4 text-[13px] text-yd-text-3">
          {available && target.version ? `Version ${target.version} · ` : ""}
          {target.requirements}
        </p>
        {available && target.installNote && (
          <p className="mx-auto mt-3 max-w-[340px] text-[12.5px] leading-[1.5] text-yd-text-3/90">{target.installNote}</p>
        )}
      </div>
    </div>
  );
}

export function Download() {
  return (
    <section id="telechargement" className="relative overflow-hidden bg-black px-6 py-24 text-yd-text md:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(139,61,255,0.25),rgba(58,123,255,0.1)_55%,transparent)]"
      />
      <div className="relative mx-auto max-w-[1080px]">
        <Reveal className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.jpg" alt="" width={88} height={88} className="mx-auto h-[72px] w-[72px] rounded-[18px] md:h-[88px] md:w-[88px] md:rounded-[22px]" />
          <h2 className="mt-8 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[64px]">
            Votre second écran <br className="hidden sm:block" />
            <span className="text-gradient">commence ici.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-[1.5] text-yd-text-2 md:text-[19px]">
            Prenez l&apos;app pour votre ordinateur (Mac ou Windows) et l&apos;app pour votre tablette. Il vous faut les deux.
          </p>
          {site.releasePage && (
            <p className="mt-4 text-[14px] text-yd-text-3">
              Version de test anticipée.{" "}
              <a href={site.releasePage} className="text-accent hover:underline" rel="noopener">
                Notes de version et empreintes SHA-256
              </a>
            </p>
          )}
        </Reveal>

        <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
          <Reveal delay={0} className="h-full">
            <DownloadCard target={site.downloads.mac} />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <DownloadCard target={site.downloads.windows} />
          </Reveal>
          <Reveal delay={0.16} className="h-full">
            <DownloadCard target={site.downloads.android} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
