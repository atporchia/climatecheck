"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import type { ClimateClaim } from "@/data/claims";

export default function ShareButton({ claim }: { claim: ClimateClaim }) {
  const t = useTranslations("ShareButton");
  const locale = useLocale();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleShare() {
    const shareUrl = `${window.location.origin}/${locale}/${claim.slug}`;
    const shareText = `"${claim.claim}"\n\n${claim.tenSecondReply}\n\n${shareUrl}`;

    try {
      const imageUrl = `${window.location.origin}/api/card/${locale}/${claim.slug}`;
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const file = new File([blob], "climatecheck.png", { type: "image/png" });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: shareText, title: "ClimateCheck" });
        return;
      }
    } catch {
      // fall through to text/link share below
    }

    if (navigator.share) {
      try {
        await navigator.share({ text: shareText, title: "ClimateCheck", url: shareUrl });
        return;
      } catch {
        // user cancelled — fall through to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setStatus("copied");
    } catch {
      setStatus("failed");
    } finally {
      setTimeout(() => setStatus("idle"), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-accent-strong hover:text-white"
    >
      {status === "copied" && t("copied")}
      {status === "failed" && t("failed")}
      {status === "idle" && t("share")}
    </button>
  );
}
