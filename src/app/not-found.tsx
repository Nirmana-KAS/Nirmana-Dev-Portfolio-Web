import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-[clamp(4rem,16vw,12rem)] font-semibold leading-none tracking-[-0.06em]">
          Lost<span className="font-serif font-normal italic text-gradient">?</span>
        </h1>
        <p className="mt-4 font-mono text-sm text-muted">❯ route not found in this universe</p>
        <Link href="/" className="mt-10 inline-block rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink">
          Back home →
        </Link>
      </div>
    </main>
  );
}
