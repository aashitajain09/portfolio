import type { Metadata } from "next";
import Image from "next/image";
import { Download, FileText, ImagePlus, Mail } from "lucide-react";
import { links } from "@/lib/content";
import { DevpostIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "About Me · Aashita Jain" };

/*
  Photo gallery: drop images into public/gallery/ and set `src`
  (e.g. "/gallery/dance.jpg"). Frames without a src show a placeholder.
*/
const photos: { src?: string; caption: string; className: string; tint: string }[] = [
  { caption: "laksh on stage", className: "col-span-2 row-span-2", tint: "bg-coral-soft text-coral-deep" },
  { caption: "campus life", className: "", tint: "bg-sage-soft text-sage-deep" },
  { caption: "hackathon crew", className: "", tint: "bg-dusty-soft text-dusty-deep" },
  { caption: "southwest summer", className: "col-span-2 sm:col-span-1", tint: "bg-mustard-soft text-mustard-deep" },
  { caption: "favorite things", className: "col-span-2", tint: "bg-sage-soft text-sage-deep" },
];

const socials = [
  { label: "Email", href: links.email, icon: <Mail className="h-5 w-5" aria-hidden="true" />, color: "hover:bg-coral hover:border-coral" },
  { label: "LinkedIn", href: links.linkedin, icon: <LinkedInIcon className="h-5 w-5" />, color: "hover:bg-dusty-deep hover:border-dusty-deep" },
  { label: "GitHub", href: links.github, icon: <GitHubIcon className="h-5 w-5" />, color: "hover:bg-ink hover:border-ink" },
  { label: "Devpost", href: links.devpost, icon: <DevpostIcon className="h-5 w-5" />, color: "hover:bg-sage-deep hover:border-sage-deep" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="font-hand text-2xl text-coral-deep">nice to meet you!</p>
        <h1 className="mt-1 font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          About <span className="text-sage-deep">Me</span>
        </h1>
        <p className="mt-5 text-lg text-ink-soft">
          I&apos;m a computer science student at UT Dallas who loves building full-stack apps, and
          I manage UTD Laksh when I&apos;m not coding.
        </p>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Gallery */}
        <section aria-label="Photo gallery" className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3">
          {photos.map((p, i) => (
            <figure
              key={p.caption}
              className={`group relative overflow-hidden rounded-3xl ${p.tint} ${p.className}`}
            >
              {p.src ? (
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  sizes="(min-width: 1024px) 400px, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-1 border-2 border-dashed border-current/25 rounded-3xl opacity-80">
                  <ImagePlus className="h-7 w-7" aria-hidden="true" />
                  <span className="text-xs font-medium">photo {i + 1}</span>
                </div>
              )}
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-paper/90 px-3 py-0.5 font-hand text-lg text-ink">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </section>

        <div className="flex flex-col gap-6">
          {/* Resume */}
          <section className="relative overflow-hidden rounded-[2rem] bg-sage-deep p-7 text-paper">
            <span aria-hidden="true" className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-mustard/40" />
            <span aria-hidden="true" className="absolute -bottom-10 right-16 h-20 w-20 rounded-full bg-coral/40" />
            <FileText className="relative h-9 w-9" aria-hidden="true" />
            <h2 className="relative mt-4 font-display text-3xl font-bold">My resume</h2>
            <p className="relative mt-2 text-paper/80">
              Experience, projects and skills, all on one page.
            </p>
            <div className="relative mt-6 flex flex-wrap gap-2">
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-sage-deep transition-colors hover:bg-mustard-soft"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View
              </a>
              <a
                href={links.resume}
                download="Aashita-Jain-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border-2 border-paper/60 px-5 py-2 text-sm font-semibold transition-colors hover:border-paper hover:bg-paper/10"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download
              </a>
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-[2rem] border border-line bg-paper p-7">
            <h2 className="font-display text-2xl font-bold">Let&apos;s connect</h2>
            <p className="mt-1 text-ink-soft">I&apos;m looking for software engineering roles.</p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`flex items-center gap-2 rounded-2xl border-2 border-line px-4 py-3 text-sm font-semibold transition-colors hover:text-paper ${s.color}`}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
