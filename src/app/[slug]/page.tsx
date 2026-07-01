import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { claims, getClaimBySlug } from "@/data/claims";
import { VERDICT_LABELS } from "@/lib/verdict";
import ClaimCard from "@/components/ClaimCard";
import ShareButton from "@/components/ShareButton";

export function generateStaticParams() {
  return claims.map((claim) => ({ slug: claim.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const claim = getClaimBySlug(slug);
  if (!claim) return {};

  const title = `"${claim.claim}" — ${VERDICT_LABELS[claim.verdict]} | ClimateCheck`;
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
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const claim = getClaimBySlug(slug);

  if (!claim) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <Link href="/" className="text-sm font-semibold text-foreground/60 hover:text-foreground">
        ← ClimateCheck
      </Link>

      <div className="mt-6">
        <ClaimCard claim={claim} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ShareButton claim={claim} />
        <a
          href={`https://cosediclima.vercel.app/en/claim/${claim.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-foreground/90 transition-colors hover:border-white/40"
        >
          Read the full explanation →
        </a>
      </div>
    </div>
  );
}
