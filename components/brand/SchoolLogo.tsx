import Link from "next/link";
import { site } from "@/lib/site";
import { EldenHeightsCrest } from "@/components/brand/EldenHeightsLogo";

/**
 * Full horizontal logo lockup: the Elden Heights crest beside the school
 * wordmark, with the parent society named underneath.
 */
export function SchoolLogo({
  className = "",
  subline = true,
  invert = false,
}: {
  className?: string;
  subline?: boolean;
  invert?: boolean;
}) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`} aria-label={`${site.name} — home`}>
      <EldenHeightsCrest
        className="h-12 w-12 shrink-0 drop-shadow-sm transition-transform duration-500 group-hover:scale-105 sm:h-[54px] sm:w-[54px]"
        withBanner={false}
      />
      <span className="flex flex-col justify-center leading-none">
        <span className={`text-[0.58rem] font-bold uppercase leading-none tracking-[0.34em] ${invert ? "text-ivory/75" : "text-ink/60"}`}>
          The
        </span>
        <span className={`mt-[4px] font-display text-[1.3rem] font-semibold leading-none tracking-tight sm:text-[1.45rem] ${invert ? "text-ivory" : "text-ink"}`}>
          Elden <span className={invert ? "text-gold-light" : "text-crimson"}>Heights</span> School
        </span>
        {subline && (
          <span className={`mt-[5px] text-[0.55rem] font-semibold uppercase leading-none tracking-[0.2em] ${invert ? "text-ivory/55" : "text-ink/45"}`}>
            Pre-Primary<span className="hidden sm:inline"> · {site.society}</span>
          </span>
        )}
      </span>
    </Link>
  );
}
