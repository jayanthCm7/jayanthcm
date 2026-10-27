<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All portfolio copy, links and projects live in `src/content/site.ts`; components only render it — keeps content editable without touching UI.
- Portfolio sections live in `src/components/portfolio/`, composed on the single `/` route with anchor ids — the owner explicitly asked for one smooth-scrolling page.
- Motion helpers live in `src/hooks/use-motion.ts` and write classes/CSS vars directly instead of React state — keeps scroll/pointer effects at 60fps.
- Scroll-reveal CSS is gated on the `html.js` class set by the inline theme script — content stays visible without JS.
- Theme (light/dark) is applied by an inline script in `__root.tsx` before paint and persisted in localStorage — avoids a flash of the wrong theme.
