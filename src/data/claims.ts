import type { Locale } from "@/i18n/routing";
import { claims as claimsEn, type ClimateClaim, type ClaimVerdict } from "./en/claims";
import { claims as claimsIt } from "./it/claims";

export type { ClimateClaim, ClaimVerdict };

export function getClaims(locale: Locale): ClimateClaim[] {
  return locale === "it" ? claimsIt : claimsEn;
}

export function getClaimBySlug(slug: string, locale: Locale): ClimateClaim | undefined {
  return getClaims(locale).find((claim) => claim.slug === slug);
}
