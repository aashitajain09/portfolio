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
      <ul className="grid gap-5 sm:grid-cols-3">
        {highlights.map((h, i) => {
          const c = accentClasses[h.accent];
          return (
            <li key={h.id}>
              <button
                type="button"
                onClick={() => open(h)}
                aria-haspopup="dialog"
                className={`group flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 border-transparent ${c.soft} p-3 text-left transition-all duration-200 hover:-translate-y-1 ${c.hoverBorder} hover:shadow-[0_10px_0_-4px] hover:shadow-ink/10 ${
                  i === 1 ? "sm:rotate-1" : i === 2 ? "sm:-rotate-1" : ""
                }`}
              >
                <PhotoFrame
                  h={h}
                  className="aspect-[4/3] w-full rounded-2xl"
                  sizes="(min-width: 640px) 33vw, 100vw"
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
              <ul className="space-y-2">
                {active.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.solid}`} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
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
