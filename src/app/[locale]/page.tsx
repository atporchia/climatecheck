import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SearchInput from "@/components/SearchInput";

const EXAMPLE_CLAIMS = [
  { slug: "il-clima-e-sempre-cambiato", key: "sempreCambiato" },
  { slug: "e-allora-la-cina", key: "allallCina" },
  { slug: "e-tutta-una-truffa-delle-elite", key: "eliteScam" },
] as const;

export default function Home() {
  const t = useTranslations("HomePage");

  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        {t("heroTitle")}
        <br />
        <span className="text-accent">{t("heroSubtitle")}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-lg text-base text-foreground/80 sm:text-lg">
        {t("heroDescription")}
      </p>

      <div className="mx-auto mt-8 w-full max-w-xl text-left">
        <SearchInput />
      </div>

      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/40">
          {t("tryAClaim")}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {EXAMPLE_CLAIMS.map((claim) => (
            <Link
              key={claim.slug}
              href={`/${claim.slug}`}
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              &ldquo;{t(`exampleClaims.${claim.key}`)}&rdquo;
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-16 text-xs text-foreground/40">
        {t("footerPre")}{" "}
        <a
          href="https://cosediclima.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground/70"
        >
          {t("footerLink")}
        </a>
        {t("footerPost")}
      </p>
    </div>
  );
}
