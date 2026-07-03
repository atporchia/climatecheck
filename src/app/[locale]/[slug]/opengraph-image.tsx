import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { getClaims, getClaimBySlug } from "@/data/claims";
import type { Locale } from "@/i18n/routing";
import { CardImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/ogImage";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export function generateStaticParams() {
  return getClaims("en").map((claim) => ({ slug: claim.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const claim = getClaimBySlug(slug, locale as Locale);

  if (!claim) {
    return new ImageResponse(<div style={{ display: "flex" }}>ClimateCheck</div>, { ...size });
  }

  const [tVerdict, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: "Verdict" }),
    getTranslations({ locale, namespace: "CardImage" }),
  ]);

  return new ImageResponse(
    <CardImage claim={claim} verdictLabel={tVerdict(claim.verdict)} tagline={tCommon("tagline")} />,
    { ...size },
  );
}
