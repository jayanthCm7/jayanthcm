import { Award, GraduationCap, Languages } from "lucide-react";

import { education, languages, leadership } from "@/content/site";
import { spotlightHandler } from "@/hooks/use-motion";
import { Container, Reveal, SectionHeader } from "./primitives";

export function Education() {
  return (
    <section id="education" className="relative py-24 md:py-36">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <SectionHeader
          index="05"
          eyebrow="Education"
          title={
            <>
              Foundations, <span className="font-accent">firmly laid.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-4 md:grid-cols-12">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 90} className={i === 0 ? "md:col-span-7" : "md:col-span-5"}>
              <article onPointerMove={spotlightHandler} className="surface-card card-lift spotlight h-full overflow-hidden p-7">
                <div className="flex items-start justify-between gap-4">
                  <GraduationCap className="size-6 text-brand" aria-hidden />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{e.period}</span>
                </div>
                <h3 className={i === 0 ? "mt-10 text-5xl font-bold text-foreground md:text-6xl" : "mt-10 text-3xl font-bold text-foreground"}>
                  {e.degree}
                </h3>
                <p className="mt-3 max-w-md text-muted-foreground">{e.school}</p>
                {e.score ? (
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="text-gradient text-4xl font-bold tracking-tight">{e.score}</span>
                    <span className="text-sm text-muted-foreground">aggregate</span>
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}

          <Reveal delay={150} className="md:col-span-6">
            <article onPointerMove={spotlightHandler} className="surface-card card-lift spotlight flex h-full items-center gap-5 overflow-hidden p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-secondary text-warm">
                <Award className="size-5" aria-hidden />
              </span>
              <div>
                <div className="eyebrow text-[0.65rem]">Leadership</div>
                <p className="mt-1 text-lg font-semibold text-foreground">{leadership.role}</p>
                <p className="text-sm text-muted-foreground">{leadership.org}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={220} className="md:col-span-6">
            <article id="languages" onPointerMove={spotlightHandler} className="surface-card card-lift spotlight flex h-full flex-wrap items-center gap-5 overflow-hidden p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-secondary text-brand">
                <Languages className="size-5" aria-hidden />
              </span>
              <div className="flex-1">
                <div className="eyebrow text-[0.65rem]">Languages</div>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <li key={l} className="chip">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
