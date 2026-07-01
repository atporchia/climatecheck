import { ImageResponse } from "next/og";
import { getClaimBySlug } from "@/data/claims";
import { CardImage, OG_IMAGE_SIZE } from "@/lib/ogImage";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const claim = getClaimBySlug(slug);

  if (!claim) {
    return new Response("Not found", { status: 404 });
  }

  return new ImageResponse(<CardImage claim={claim} />, { ...OG_IMAGE_SIZE });
}
