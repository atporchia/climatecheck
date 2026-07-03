import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { getClaimBySlug } from "@/data/claims";
import type { Locale } from "@/i18n/routing";
import { CardImage, OG_IMAGE_SIZE } from "@/lib/ogImage";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> },
) {
  const { locale, slug } = await params;
  const claim = getClaimBySlug(slug, locale as Locale);

  if (!claim) {
    return new Response("Not found", { status: 404 });
  }

  const [tVerdict, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: "Verdict" }),
    getTranslations({ locale, namespace: "CardImage" }),
  ]);

  return new ImageResponse(
    <CardImage claim={claim} verdictLabel={tVerdict(claim.verdict)} tagline={tCommon("tagline")} />,
    { ...OG_IMAGE_SIZE },
  );
}
