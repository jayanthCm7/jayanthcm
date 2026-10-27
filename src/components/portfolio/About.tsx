import type { CSSProperties } from "react";

import { about } from "@/content/site";
import { spotlightHandler } from "@/hooks/use-motion";
import { Container, NamedIcon, Reveal, SectionHeader } from "./primitives";

export function About() {
  const loop = [...about.interests, ...about.interests, ...about.interests, ...about.interests];

  return (
    <section id="about" className="relative py-24 md:py-36">
      <Container>
        <SectionHeader
          index="01"
          eyebrow="About"
          title={
            <>
              Where clinical care meets <span className="font-accent text-gradient">thoughtful</span> technology.
            </>
          }
        />

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5" delay={80}>
            <p className="text-xl leading-[1.7] text-foreground/90 md:text-[1.35rem]">
              <span className="float-left mr-3 mt-1 font-accent text-7xl leading-[0.8] text-brand">I</span>
              {about.text.slice(1)}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
            {about.highlights.map((h, i) => (
              <Reveal key={h.title} delay={120 + i * 90}>
                <article
                  onPointerMove={spotlightHandler}
                  className="surface-card card-lift spotlight group h-full overflow-hidden p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-border bg-secondary text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <NamedIcon name={h.icon} className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold tracking-tight text-foreground">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>

      <Reveal className="mt-20" delay={100}>
        <div className="eyebrow mb-5 text-center">Interests</div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]" aria-label="Interests">
            {loop.map((tag, i) => (
              <li
                key={`${tag}-${i}`}
                aria-hidden={i >= about.interests.length ? true : undefined}
                className="chip px-5 py-2.5 text-base"
                style={{ "--d": `${i * 40}ms` } as CSSProperties}
              >
                <span className="size-1.5 rounded-full bg-gradient-to-r from-brand to-brand-2" aria-hidden />
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
