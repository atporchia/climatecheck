import type { ClimateClaim } from "@/data/claims";
import { VERDICT_HEX } from "@/lib/verdict";

export function CardImage({
  claim,
  verdictLabel,
  tagline,
}: {
  claim: ClimateClaim;
  verdictLabel: string;
  tagline: string;
}) {
  const accent = VERDICT_HEX[claim.verdict];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        backgroundColor: "#181616",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "flex-start",
          padding: "10px 22px",
          borderRadius: "999px",
          border: `2px solid ${accent}`,
          color: accent,
          fontSize: 26,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        {verdictLabel}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 40,
          fontSize: 48,
          fontWeight: 800,
          color: "#f5f5f4",
          lineHeight: 1.25,
        }}
      >
        &ldquo;{claim.claim}&rdquo;
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 32,
          fontSize: 30,
          color: "#f5f5f4",
          opacity: 0.92,
          lineHeight: 1.4,
        }}
      >
        {claim.tenSecondReply}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 48,
          fontSize: 26,
          fontWeight: 700,
          color: "#fb923c",
        }}
      >
        {tagline}
      </div>
    </div>
  );
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = "image/png";
