import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";

import { site } from "@/content/site";
import { useMagnetic, useRipple, useTypewriter } from "@/hooks/use-motion";
import { Container } from "./primitives";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const [typingPaused, setTypingPaused] = useState(false);
  const word = useTypewriter(site.roles, { paused: typingPaused });
  const magnetic = useMagnetic<HTMLAnchorElement>(0.25);
  const ripple = useRipple();

  return (
    <section id="top" className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 md:pb-32 md:pt-44">
      <Backdrop />

      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <div className="load-up chip w-fit text-xs" style={d(0)}>
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            <span className="text-muted-foreground">Currently</span>
            <span>Medical Officer · PHC</span>
          </div>

          <h1 className="load-up mt-7 text-[clamp(3.1rem,9vw,6.75rem)] font-bold leading-[0.92] tracking-[-0.055em] text-foreground" style={d(80)}>
            Dr Jayanth
            <br />
            <span className="font-accent text-gradient pr-2 text-[1.08em] tracking-[-0.02em]">C M</span>
          </h1>

          <p className="load-up mt-6 flex min-h-[2.25rem] flex-wrap items-baseline gap-x-2 text-xl font-medium text-foreground md:text-2xl" style={d(160)}>
            <span className="text-muted-foreground">I'm a</span>
            <button
              type="button"
              onClick={() => setTypingPaused((value) => !value)}
              aria-label={typingPaused ? "Play role animation" : "Pause role animation"}
              title={typingPaused ? "Click to play" : "Click to pause"}
              className="relative cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span aria-hidden>{word}</span>
              <span className="sr-only">{site.roles.join(", ")}</span>
              <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-[caret_1s_steps(1)_infinite] bg-brand" aria-hidden />
            </button>
          </p>

          <p className="load-up mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground" style={d(240)}>
            {site.positioning}
          </p>

          <div className="load-up mt-9 flex flex-wrap items-center gap-3" style={d(320)}>
            <a
              ref={magnetic}
              href="#projects"
              onPointerDown={ripple}
              className="btn btn-primary group h-[3.25rem] px-6"
            >
              View my work
              <ArrowUpRight className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" onPointerDown={ripple} className="btn btn-ghost h-[3.25rem] px-6">
              Say Hello <span aria-hidden>👋</span>
            </a>
            {site.cv.available ? (
              <a href={site.cv.url} download className="btn h-[3.25rem] px-4 text-muted-foreground hover:text-foreground">
                <Download /> Download CV
              </a>
            ) : null}
          </div>

          <div className="load-up mt-12 flex flex-wrap items-center gap-x-6 gap-y-3" style={d(400)}>
            <div className="flex items-center gap-3 font-mono text-[0.78rem] uppercase tracking-[0.18em] text-muted-foreground">
              {site.tagline.map((t, i) => (
                <span key={t} className="flex items-center gap-3">
                  {i > 0 ? <span className="size-1 rounded-full bg-warm" aria-hidden /> : null}
                  {t.replace(".", "")}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="load-up" style={d(200)}>
            <IdentitySeal />
          </div>
        </div>
      </Container>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <ArrowDown className="size-3.5 animate-bounce" /> Scroll
      </a>
    </section>
  );
}

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -left-[10%] top-[-10%] size-[42rem] animate-blob rounded-full bg-[var(--blob-1)] blur-[110px]" />
      <div className="absolute right-[-12%] top-[10%] size-[36rem] animate-blob rounded-full bg-[var(--blob-2)] blur-[110px] [animation-delay:-7s]" />
      <div className="absolute bottom-[-20%] left-[30%] size-[28rem] animate-blob rounded-full bg-[var(--blob-3)] blur-[120px] [animation-delay:-14s]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

function IdentitySeal() {
  return (
    <div className="relative mx-auto w-full max-w-[330px]" data-testid="identity-seal">
      {/* pulsing halo */}
      <div className="absolute inset-[9%] animate-pulse-ring rounded-full border border-brand/40" aria-hidden />

      {/* animated gradient ring */}
      <div className="ring-arch relative aspect-square rounded-full p-[3px] shadow-[var(--shadow-lift)]">
        <div className="relative size-full overflow-hidden rounded-full bg-card">
          <Medallion />
        </div>
      </div>

      <FloatCard className="-left-5 -top-4 sm:-left-9" delay="0s">
        <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-on-brand">
          <Sparkles className="size-4" />
        </span>
        <span className="leading-tight">
          <span className="eyebrow block text-[0.6rem]">Building</span>
          <span className="text-sm font-semibold text-foreground">OPD Compass</span>
        </span>
      </FloatCard>

      <FloatCard className="-right-4 -bottom-3 sm:-right-7" delay="-3s">
        <MapPin className="size-4 text-warm" />
        <span className="text-sm font-semibold text-foreground">Bengaluru, IN</span>
      </FloatCard>
    </div>
  );
}

/**
 * Compact identity medallion — no photo needed.
 * Monogram over concentric insets, a rotating caption ring, instrument bezel
 * ticks and a live ECG trace.
 */
function Medallion() {
  return (
    <div className="relative grid size-full place-items-center overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--blob-2),transparent_60%),radial-gradient(circle_at_80%_90%,var(--blob-1),transparent_55%)]" />
      <div className="bg-grid absolute inset-0 opacity-70" />

      {/* bezel ticks */}
      <div
        className="absolute inset-[3%] rounded-full opacity-70"
        aria-hidden
        style={{
          background:
            "repeating-conic-gradient(from 0deg, var(--border) 0 0.9deg, transparent 0.9deg 7.5deg)",
          maskImage: "radial-gradient(circle, transparent 88%, black 89%, black 96%, transparent 97%)",
        }}
      />

      {/* concentric insets */}
      <div className="absolute inset-[14%] rounded-full border border-border/70" aria-hidden />
      <div className="absolute inset-[18%] rounded-full border border-border/40" aria-hidden />

      {/* rotating caption ring */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        className="absolute inset-0 size-full animate-spin-slow [animation-duration:38s]"
      >
        <defs>
          <path
            id="medallion-caption"
            d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
          />
        </defs>
        <text
          fill="var(--muted-foreground)"
          className="font-mono uppercase"
          style={{ fontSize: 7.6, letterSpacing: "0.3em" }}
        >
          <textPath href="#medallion-caption">
            MBBS · Medical Officer · Health-Tech Builder · AI in Healthcare ·
          </textPath>
        </text>
      </svg>

      {/* centre */}
      <div className="relative flex flex-col items-center">
        <span className="font-accent text-gradient text-[5.25rem] leading-none drop-shadow-sm">
          {site.initials}
        </span>
        <EcgTrace />
        <span className="eyebrow mt-1.5 text-[0.56rem] tracking-[0.28em]">{site.name}</span>
      </div>
    </div>
  );
}

/** Faint trace with a bright pulse travelling along it. */
function EcgTrace() {
  const d = "M2 12 H26 l5 0 4 -8 5 16 4 -12 3 4 H62 l6 0 3 -5 4 10 3 -5 H118";
  return (
    <svg viewBox="0 0 120 24" fill="none" className="mt-2 h-5 w-28" aria-hidden>
      <path
        d={d}
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        stroke="var(--brand)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="0.26 0.74"
        className="animate-[ecg_3.2s_linear_infinite]"
      />
    </svg>
  );
}

function FloatCard({ children, className, delay }: { children: ReactNode; className?: string; delay: string }) {
  return (
    <div
      className={`glass absolute flex animate-float items-center gap-2.5 rounded-2xl border border-border px-3.5 py-2.5 shadow-[var(--shadow-lift)] ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}
