import { ImageResponse } from "next/og";
import { claims, getClaimBySlug } from "@/data/claims";
import { CardImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/ogImage";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export function generateStaticParams() {
  return claims.map((claim) => ({ slug: claim.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const claim = getClaimBySlug(slug);

  return new ImageResponse(
    claim ? <CardImage claim={claim} /> : <div style={{ display: "flex" }}>ClimateCheck</div>,
    { ...size },
  );
}
