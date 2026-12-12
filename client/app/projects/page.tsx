import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { accentClasses, projects } from "@/lib/content";
import { DevpostIcon, GitHubIcon, NamedIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "Projects · Aashita Jain" };

const tagColors = [
  "bg-sage-soft text-sage-deep",
  "bg-dusty-soft text-dusty-deep",
  "bg-mustard-soft text-mustard-deep",
  "bg-coral-soft text-coral-deep",
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="font-hand text-2xl text-coral-deep">things i&apos;ve built</p>
        <h1 className="mt-1 font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          Welcome to my <span className="text-sage-deep">Projects</span>
        </h1>
        <p className="mt-5 text-lg text-ink-soft">
          A couple of things I&apos;ve designed and built end to end, from the front end to the APIs
          behind it.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {projects.map((p) => {
          const c = accentClasses[p.accent];
          const projectLinks = [
            { label: "GitHub", href: p.links.github, icon: <GitHubIcon className="h-4 w-4" /> },
            { label: "Devpost", href: p.links.devpost, icon: <DevpostIcon className="h-4 w-4" /> },
            { label: "Live demo", href: p.links.demo, icon: <ExternalLink className="h-4 w-4" aria-hidden="true" /> },
          ];
          return (
            <article
              key={p.id}
              id={p.id}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-[2rem] border border-line bg-paper shadow-[0_12px_0_-6px] shadow-ink/5"
            >
              <div className={`relative grid h-48 place-items-center ${c.soft} sm:h-56`}>
                <span aria-hidden="true" className={`absolute top-6 left-8 h-10 w-10 rounded-full ${c.solid} opacity-30`} />
                <span aria-hidden="true" className="absolute right-10 bottom-8 h-16 w-16 rounded-2xl bg-paper/60 rotate-12" />
                <span className={`relative grid h-24 w-24 place-items-center rounded-3xl ${c.solid} text-paper shadow-lg -rotate-3`}>
                  <NamedIcon name={p.icon} className="h-12 w-12" strokeWidth={1.75} />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                <div>
                  <h2 className="font-display text-3xl font-bold tracking-tight">{p.title}</h2>
                  <p className="mt-3 text-ink-soft">{p.description}</p>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.tags.map((t, i) => (
                    <li key={t} className={`rounded-full px-3 py-1 text-sm font-medium ${tagColors[i % tagColors.length]}`}>
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
                  {projectLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {l.icon}
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
