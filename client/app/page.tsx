import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HighlightCards from "@/components/HighlightCards";

export default function Home() {
  return (
    <div className="relative overflow-clip">
      {/* soft color blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mustard-soft blur-2xl sm:h-96 sm:w-96" />
        <div className="absolute top-1/3 -left-28 h-64 w-64 rounded-full bg-sage-soft blur-2xl" />
        <div className="absolute right-1/4 bottom-0 h-56 w-56 rounded-full bg-coral-soft/70 blur-2xl" />
      </div>

      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 lg:pt-28">
        <p className="font-hand text-3xl text-coral-deep sm:text-4xl">Hi! I&apos;m</p>
        <h1 className="mt-1 font-display text-[clamp(3.5rem,13vw,9.5rem)] leading-[0.88] font-extrabold tracking-tight">
          Aashita <span className="text-sage-deep">Jain</span>
          <span className="text-mustard">.</span>
        </h1>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-ink-soft sm:text-xl">
          <span>full-stack developer</span>
          <span aria-hidden="true" className="text-coral">•</span>
          <span>cs @ utd</span>
          <span aria-hidden="true" className="text-dusty">•</span>
          <span>UTD Laksh manager</span>
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-sage-deep px-5 py-2.5 font-medium text-paper transition-colors hover:bg-ink"
          >
            See my projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-5 py-2 font-medium transition-colors hover:border-sage hover:bg-sage-soft"
          >
            About me
          </Link>
        </div>
      </section>

      <section aria-labelledby="highlights-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 id="highlights-title" className="mb-4 font-hand text-2xl text-ink-soft">
          a few highlights ↓
        </h2>
        <HighlightCards />
      </section>
    </div>
  );
}
