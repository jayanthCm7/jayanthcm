import type { CSSProperties } from "react";

import { skills } from "@/content/site";
import { spotlightHandler } from "@/hooks/use-motion";
import { Container, NamedIcon, Reveal, SectionHeader } from "./primitives";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-36">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <SectionHeader
          index="04"
          eyebrow="Skills"
          title={
            <>
              A toolkit for <span className="font-accent">care</span> and <span className="font-accent text-gradient">craft.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {skills.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 100}>
              <article onPointerMove={spotlightHandler} className="surface-card card-lift spotlight h-full overflow-hidden p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <NamedIcon name={g.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-foreground">{g.group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s, i) => (
                    <li key={s} className="pop chip" style={{ "--d": `${200 + i * 70}ms` } as CSSProperties}>
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
