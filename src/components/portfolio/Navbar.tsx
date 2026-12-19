import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { nav, site } from "@/content/site";
import { useScrolled, useScrollSpy } from "@/hooks/use-motion";
import { useTheme } from "@/hooks/use-theme";

const ids = nav.map((n) => n.id);

export function Navbar() {
  const scrolled = useScrolled(24);
  const active = useScrollSpy(ids);
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "premium-nav relative flex w-full items-center justify-between gap-3 rounded-full border transition-all duration-700 ease-[var(--ease-out-expo)]",
          scrolled
            ? "glass max-w-[920px] border-border py-1.5 pl-2 pr-1.5 shadow-[var(--shadow-soft)]"
            : "max-w-[1100px] border-transparent py-3 pl-2 pr-2",
        )}
      >
        <a href="#top" className="group flex items-center gap-2.5 rounded-full pr-2" aria-label="Back to top">
          <span className="relative grid size-9 place-items-center rounded-full bg-primary text-[0.8rem] font-semibold tracking-tight text-primary-foreground">
            <span className="font-accent text-base">{site.initials}</span>
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-background bg-warm" aria-hidden />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            {site.name}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                  active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === item.id ? (
                  <span className="absolute inset-0 -z-10 rounded-full bg-secondary" aria-hidden />
                ) : null}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            className="icon-btn size-10 border-transparent bg-transparent"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          {site.cv.available ? (
            <a href={site.cv.url} download className="btn btn-primary hidden h-10 px-4 text-sm sm:inline-flex">
              <Download /> CV
            </a>
          ) : (
            <a href="#contact" className="btn btn-primary hidden h-10 px-4 text-sm sm:inline-flex">
              Say Hello
            </a>
          )}
          <button
            type="button"
            className="icon-btn size-10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open ? (
          <div
            id="mobile-menu"
            className="glass spring-in absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-3xl border border-border p-2 shadow-[var(--shadow-lift)] lg:hidden"
          >
            <ul className="grid">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium",
                      active === item.id ? "bg-secondary text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
