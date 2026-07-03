import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getClaims, getClaimBySlug } from "@/data/claims";
import type { Locale } from "@/i18n/routing";
import ClaimCard from "@/components/ClaimCard";
import ShareButton from "@/components/ShareButton";

export function generateStaticParams() {
  return getClaims("en").map((claim) => ({ slug: claim.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const claim = getClaimBySlug(slug, locale as Locale);
  if (!claim) return {};

  const t = await getTranslations({ locale, namespace: "Verdict" });
  const title = `"${claim.claim}" — ${t(claim.verdict)} | ClimateCheck`;
  const description = claim.tenSecondReply;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ClaimPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const claim = getClaimBySlug(slug, locale as Locale);

  if (!claim) {
    notFound();
  }

  const t = await getTranslations("ClaimPage");

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <Link href="/" className="text-sm font-semibold text-foreground/60 hover:text-foreground">
        {t("backLink")}
      </Link>

      <div className="mt-6">
        <ClaimCard claim={claim} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ShareButton claim={claim} />
        <a
          href={`https://cosediclima.vercel.app/${locale}/claim/${claim.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-foreground/90 transition-colors hover:border-white/40"
        >
          {t("readFullExplanation")}
        </a>
      </div>
    </div>
  );
}
