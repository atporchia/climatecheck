import Link from "next/link";
import SearchInput from "@/components/SearchInput";

const EXAMPLE_CLAIMS = [
  { slug: "il-clima-e-sempre-cambiato", text: "The climate has always changed." },
  { slug: "e-allora-la-cina", text: "China pollutes, so there's nothing we can do." },
  { slug: "e-tutta-una-truffa-delle-elite", text: "It's all a scam by the elites." },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        Climate isn&apos;t an opinion.
        <br />
        <span className="text-accent">Check it before you share it.</span>
      </h1>
      <p className="mx-auto mt-5 max-w-lg text-base text-foreground/80 sm:text-lg">
        Paste a climate claim. Get a card you can actually send back — short verdict, ready
        reply, no essay required.
      </p>

      <div className="mx-auto mt-8 w-full max-w-xl text-left">
        <SearchInput />
      </div>

      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/40">
          Try a claim you&apos;ve heard before
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {EXAMPLE_CLAIMS.map((claim) => (
            <Link
              key={claim.slug}
              href={`/${claim.slug}`}
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              &ldquo;{claim.text}&rdquo;
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-16 text-xs text-foreground/40">
        A fast, shareable spin-off of{" "}
        <a
          href="https://cosediclima.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground/70"
        >
          CoseDiClima
        </a>
        , which has the full explanations and sources.
      </p>
    </div>
  );
}
