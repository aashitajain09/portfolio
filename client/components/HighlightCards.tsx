"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, ImagePlus, X } from "lucide-react";
import { accentClasses, highlights, type Highlight } from "@/lib/content";
import { NamedIcon } from "./Icons";

/* Photo frame: shows the personal picture if one is set, otherwise a placeholder. */
function PhotoFrame({ h, className, sizes }: { h: Highlight; className: string; sizes: string }) {
  const c = accentClasses[h.accent];
  return (
    <div className={`relative overflow-hidden bg-paper/70 ${c.text} ${className}`}>
      {h.image ? (
        <Image src={h.image} alt={h.imageAlt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="absolute inset-2 flex flex-col items-center justify-center gap-1 rounded-[inherit] border-2 border-dashed border-current/30 opacity-80">
          <ImagePlus className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs font-medium">add a photo</span>
        </div>
      )}
    </div>
  );
}

/*
  Each card gets a gentle tilt; on desktop they're scattered as a collage.
  Positions are tuned so cards only overlap at their corners.
*/
const placements = [
  "-rotate-2 lg:absolute lg:top-0 lg:left-[2%] lg:-rotate-6",
  "rotate-2 lg:absolute lg:top-[24%] lg:right-0 lg:rotate-[5deg]",
  "-rotate-1 lg:absolute lg:bottom-0 lg:left-[8%] lg:-rotate-2",
];

const tapes = ["bg-mustard-soft/90 -rotate-3", "bg-dusty-soft/90 rotate-2", "bg-coral-soft/90 -rotate-2"];

export default function HighlightCards() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Highlight | null>(null);

  function open(h: Highlight) {
    setActive(h);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  const a = active ? accentClasses[active.accent] : null;

  return (
    <>
      <section aria-labelledby="highlights-title" className="relative min-w-0">
        <h2 id="highlights-title" className="mb-1 font-hand text-2xl text-ink-soft lg:sr-only">
          a few highlights <span aria-hidden="true">· swipe →</span>
        </h2>

        {/* desktop-only doodles */}
        <div aria-hidden="true" className="pointer-events-none hidden lg:block">
          <span className="absolute top-[6%] right-[14%] text-3xl text-coral">✦</span>
          <span className="absolute top-[15%] right-[4%] text-xl text-dusty">✦</span>
          <span className="absolute top-[47%] left-[44%] text-2xl text-mustard">✿</span>
          <span className="absolute right-[3%] bottom-[11%] rotate-[-6deg] font-hand text-2xl leading-tight text-ink-soft">
            psst… click one!
            <svg viewBox="0 0 60 40" className="ml-6 h-9 w-14 text-coral" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M52 4C40 22 22 30 6 30" />
              <path d="M14 22 6 30l9 6" />
            </svg>
          </span>
        </div>

        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-6 pb-8 sm:-mx-6 sm:px-6 lg:relative lg:mx-0 lg:block lg:h-[40rem] lg:overflow-visible lg:p-0">
          {highlights.map((h, i) => {
            const c = accentClasses[h.accent];
            return (
              <li
                key={h.id}
                className={`relative w-[min(72vw,17rem)] shrink-0 snap-center transition-transform duration-300 hover:z-20 hover:rotate-0 focus-within:z-20 focus-within:rotate-0 lg:w-[15.5rem] lg:hover:rotate-0 lg:focus-within:rotate-0 ${placements[i % placements.length]}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 ${tapes[i % tapes.length]} shadow-sm`}
                />
                <button
                  type="button"
                  onClick={() => open(h)}
                  aria-haspopup="dialog"
                  className={`group flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 border-transparent ${c.soft} p-3 text-left shadow-[0_14px_30px_-18px] shadow-ink/40 transition-all duration-200 hover:-translate-y-1 ${c.hoverBorder}`}
                >
                  <PhotoFrame
                    h={h}
                    className="aspect-[4/3] w-full rounded-2xl"
                    sizes="(min-width: 1024px) 248px, 72vw"
                  />
                  <span className="relative flex flex-1 flex-col items-start gap-3 px-2 pt-0 pb-2">
                    <span
                      className={`-mt-6 grid h-12 w-12 place-items-center rounded-2xl border-4 border-cream ${c.solid} text-paper transition-transform group-hover:-rotate-6`}
                    >
                      <NamedIcon name={h.icon} className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span>
                      <span className={`block text-xs font-semibold tracking-wider uppercase ${c.text}`}>
                        {h.role}
                      </span>
                      <span className="mt-1 block font-display text-xl font-bold leading-tight">
                        {h.title}
                      </span>
                    </span>
                    <span className={`mt-auto inline-flex items-center gap-1 text-sm font-medium ${c.text}`}>
                      Peek inside
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="highlight-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-paper p-0 text-ink shadow-2xl"
      >
        {active && a && (
          <div>
            <div className={`${a.soft} p-3`}>
              <div className="relative">
                <PhotoFrame h={active} className="aspect-[16/10] w-full rounded-2xl" sizes="448px" />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="absolute top-2 right-2 rounded-full bg-paper/90 p-1.5 text-ink-soft hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center gap-3 px-3 pt-4 pb-2">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${a.solid} text-paper`}>
                  <NamedIcon name={active.icon} className="h-6 w-6" strokeWidth={2} />
                </span>
                <div>
                  <p className={`text-xs font-semibold tracking-wider uppercase ${a.text}`}>{active.role}</p>
                  <h2 id="highlight-title" className="font-display text-2xl font-bold leading-tight">
                    {active.title}
                  </h2>
                </div>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-ink-soft">{active.summary}</p>
              {active.points && active.points.length > 0 && (
                <ul className="space-y-2">
                  {active.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.solid}`} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {active.cta && (
                <a
                  href={active.cta.href}
                  onClick={close}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-sage-deep"
                >
                  {active.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
