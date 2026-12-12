"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { accentClasses, highlights, type Highlight } from "@/lib/content";
import { NamedIcon } from "./Icons";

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
      <ul className="grid gap-4 sm:grid-cols-3">
        {highlights.map((h, i) => {
          const c = accentClasses[h.accent];
          return (
            <li key={h.id}>
              <button
                type="button"
                onClick={() => open(h)}
                aria-haspopup="dialog"
                className={`group flex h-full w-full flex-col items-start gap-4 rounded-3xl border-2 border-transparent ${c.soft} p-5 text-left transition-all duration-200 hover:-translate-y-1 ${c.hoverBorder} hover:shadow-[0_10px_0_-4px] hover:shadow-ink/10 ${
                  i === 1 ? "sm:rotate-1" : i === 2 ? "sm:-rotate-1" : ""
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${c.solid} text-paper transition-transform group-hover:-rotate-6`}
                >
                  <NamedIcon name={h.icon} className="h-6 w-6" strokeWidth={2} />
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
            <div className={`flex items-start justify-between gap-4 ${a.soft} p-6`}>
              <div className="flex items-center gap-3">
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
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-full p-1.5 text-ink-soft hover:bg-paper/70 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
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
                <Link
                  href={active.cta.href}
                  onClick={close}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-sage-deep"
                >
                  {active.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
