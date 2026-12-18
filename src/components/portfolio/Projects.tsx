import { ArrowUpRight, BookOpen, Calculator, Github, ShieldCheck, TriangleAlert } from "lucide-react";

import { featuredProject as p, handbookProject, otherProjects } from "@/content/site";
import { spotlightHandler, useRipple, useTilt } from "@/hooks/use-motion";
import { Container, NamedIcon, Reveal, SectionHeader } from "./primitives";

export function Projects() {
  const tilt = useTilt<HTMLDivElement>(6);
  const ripple = useRipple();

  return (
    <section id="projects" className="relative py-24 md:py-36">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Tools built at the <span className="font-accent text-gradient">bedside.</span>
            </>
          }
          lead="Practical software shaped by real OPD days — fast, private and made for clinicians."
        />

        {/* Featured */}
        <Reveal className="mt-16" delay={80}>
          <article className="surface-card overflow-hidden p-3 sm:p-4">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-7">
                <div
                  ref={tilt}
                  className="relative overflow-hidden rounded-[1.25rem] border border-border bg-secondary shadow-[var(--shadow-lift)] transition-transform duration-500 ease-[var(--ease-out-expo)] will-change-transform"
                >
                  {/* browser chrome */}
                  <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
                    <div className="flex gap-1.5" aria-hidden>
                      <span className="size-2.5 rounded-full bg-destructive/70" />
                      <span className="size-2.5 rounded-full bg-warm/80" />
                      <span className="size-2.5 rounded-full bg-success/80" />
                    </div>
                    <div className="mx-auto flex min-w-0 max-w-xs flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-secondary px-3 py-1 font-mono text-[0.7rem] text-muted-foreground">
                      <ShieldCheck className="size-3 shrink-0 text-success" aria-hidden />
                      <span className="truncate">opdcompass.medtech.workers.dev</span>
                    </div>
                    <span className="w-10" aria-hidden />
                  </div>
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="group relative block" aria-label="Open OPD Compass live site">
                    <img
                      src={p.image}
                      alt="OPD Compass home screen — search a chief complaint for probable diagnosis, investigations and red flags"
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_var(--gx,50%)_var(--gy,50%),oklch(1_0_0/0.12),transparent_60%)]" aria-hidden />
                  </a>
                </div>
              </div>

              <div className="flex flex-col px-3 pb-4 sm:px-4 lg:col-span-5 lg:py-4 lg:pr-5">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-on-brand">
                    Featured
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                </div>
                <h3 className="mt-5 text-4xl font-bold text-foreground">{p.name}</h3>
                <p className="mt-1.5 font-accent text-xl text-muted-foreground">{p.subtitle}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-foreground/85">{p.description}</p>

                <dl className="mt-6 grid grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border">
                  {p.stats.map((s) => (
                    <div key={s.label} className="px-3 py-3.5 text-center">
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="text-2xl font-bold tracking-tight text-foreground">{s.value}</dd>
                      <dd className="mt-0.5 text-[0.7rem] leading-tight text-muted-foreground">{s.label}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-foreground/85">
                      <span className="mt-[0.6em] h-px w-3 shrink-0 bg-brand" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a href={p.live} target="_blank" rel="noopener noreferrer" onPointerDown={ripple} className="btn btn-primary group">
                    Open live <ArrowUpRight className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <a href={p.code} target="_blank" rel="noopener noreferrer" onPointerDown={ripple} className="btn btn-ghost">
                    <Github /> Source
                  </a>
                </div>
              </div>
            </div>

            {/* calculators + tech + note */}
            <div className="mt-4 grid gap-4 border-t border-border px-3 pb-3 pt-6 sm:px-4 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="eyebrow mb-3 flex items-center gap-2 text-[0.65rem]">
                  <Calculator className="size-3.5" aria-hidden /> 8 clinical calculators
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.calculators.map((c) => (
                    <span key={c} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/80">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="eyebrow mb-3 text-[0.65rem]">Built with</div>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-primary/[0.06] px-2 py-1 font-mono text-[0.7rem] text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="flex items-start gap-2.5 rounded-xl border border-warm/30 bg-warm/[0.07] px-4 py-3 text-sm text-foreground/85 md:col-span-12">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warm" aria-hidden />
                {p.note}
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-6" delay={120}>
          <article className="surface-card grid gap-5 p-5 sm:p-7 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="grid size-12 place-items-center rounded-lg border border-border bg-secondary text-brand">
              <BookOpen className="size-5" aria-hidden />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">{handbookProject.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {handbookProject.description}
              </p>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warm" aria-hidden />
                {handbookProject.note}
              </p>
            </div>
            <a
              href={handbookProject.link}
              target="_blank"
              rel="noopener noreferrer"
              onPointerDown={ripple}
              className="btn btn-primary group whitespace-nowrap"
            >
              {handbookProject.button}
              <ArrowUpRight className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </article>
        </Reveal>

        {/* Other */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((o, i) => (
            <Reveal key={o.title} delay={i * 90}>
              <article onPointerMove={spotlightHandler} className="surface-card card-lift spotlight group h-full overflow-hidden p-4">
                {"image" in o ? (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-secondary">
                    <img
                      src={o.image}
                      alt={o.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-xl border border-dashed border-border bg-secondary">
                    <div className="bg-grid absolute inset-0" aria-hidden />
                    <NamedIcon name={o.icon} className="relative size-8 text-muted-foreground transition-all duration-500 group-hover:scale-110 group-hover:text-brand" />
                  </div>
                )}
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-[0.65rem]">{o.kind}</span>
                    <span className="shrink-0 font-mono text-[0.65rem] text-muted-foreground">
                      {"status" in o ? o.status : "Coming soon"}
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{o.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
