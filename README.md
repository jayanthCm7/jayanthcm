# Dr Jayanth C M — Portfolio

Single-page portfolio built with TanStack Start, React 19 and Tailwind CSS v4.

## Edit content
All text, links and projects live in **`src/content/site.ts`**. Footer legal text lives in
`src/components/portfolio/legal.ts`. Design tokens (colours, fonts, shadows, animations) live in
`src/styles.css`.

## Run locally
```bash
bun install
bun run dev      # http://localhost:8080
bun run build    # production build
```

## Deploy
- **Lovable:** click *Publish* in the editor (recommended — no setup).
- **Cloudflare Workers:** the build targets Workers; `bun run build`, then deploy the output with Wrangler.

## Replace checklist
- [ ] Profile photo → add `public/images/jayanth-profile.jpg`, then set `site.photo = "/images/jayanth-profile.jpg"`
- [ ] CV → add `public/Dr-Jayanth-CM-CV.pdf`, then set `site.cv.available = true`
- [ ] LinkedIn URL (`site.socials.linkedin`)
- [ ] GitHub URL (`site.socials.github`) and OPD Compass code link (`featuredProject.code`)
- [ ] PHC location — `[Location]`
- [ ] Internship hospital — `[Government Hospital name]`
- [ ] NGO name — `[NGO name]`
- [ ] College name — `[College name]` (education + leadership)
- [ ] 2nd PUC year — `[Year]`
- [ ] Other projects — `[Logo design work]`, `[Poster campaigns]`, `[Website for ___]`
- [ ] Public URL → `site.siteUrl` (enables canonical tag), plus `public/sitemap.xml` and `public/robots.txt`
- [ ] Social share image (1200×630) once the site has a public URL
- [ ] `site.lastUpdated`
