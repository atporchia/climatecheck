import { useTranslations } from "next-intl";
import type { ClimateClaim } from "@/data/claims";
import { VERDICT_STYLES } from "@/lib/verdict";

export default function ClaimCard({ claim }: { claim: ClimateClaim }) {
  const t = useTranslations("Verdict");
  const tCommon = useTranslations("Common");

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
      <span
        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${VERDICT_STYLES[claim.verdict]}`}
      >
        {t(claim.verdict)}
      </span>
      <p className="mt-4 text-xl font-extrabold sm:text-2xl">&ldquo;{claim.claim}&rdquo;</p>
      <p className="mt-4 text-lg text-foreground/90">{claim.tenSecondReply}</p>
      <p className="mt-6 text-xs text-foreground/40">ClimateCheck — {tCommon("tagline")}</p>
    </div>
  );
}
