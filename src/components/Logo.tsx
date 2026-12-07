type Props = { className?: string; withWordmark?: boolean; size?: number };

/**
 * Logo YOYO DISPLAY : monogramme officiel (design-preview/assets/monogramme-yoyo-display.svg)
 * + logotype selon la charte (« YOYO » 800 +0,08em, « DISPLAY » 500 +0,42em).
 */
export function Logo({ className = "", withWordmark = true, size = 26 }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/monogram.svg" alt="" width={size} height={size} className="shrink-0" />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">YOYO</span>
          <span className="mt-[2px] text-[7.5px] font-medium tracking-[0.42em] opacity-70">DISPLAY</span>
        </span>
      )}
    </span>
  );
}
