# PLAN.md — Portfolio Characteristic Redesign & Dependency Upgrade

## Current Goal
Restore and elevate the portfolio's distinctive cultural identity around the carved Bantu mask (`public/img/bantu.png`), infuse cohesive "deep-roots minimalism" (terracotta ochre + verdigris malachite teal + warm obsidian/alabaster + carved geometric diamond/chevron motifs), upgrade all libraries cleanly, and improve site-wide UX (theme toggle, latest writing on home, interactive blog tag filtering + date sorting + reading time + reading progress bar).

## Architecture & Constraints
- Framework: Nuxt 4 + `@nuxt/content` v3 + `@nuxt/icon` + `@nuxt/image` + `@nuxt/fonts` + `nuxt-studio` + `@vueuse/nuxt`
- Package Manager: `pnpm` (CI runs `pnpm install --frozen-lockfile && pnpm run generate` on Node 22 and deploys `.output/public` to Azure Static Web Apps)
- Preserve all user content (`content/about.yml`, `content/blog/*.md`) and Nuxt Studio config in `nuxt.config.ts`
- Visually verify light & dark themes, Bantu mask hero, and blog filtering/post reading in the browser subagent

## Steps
- [x] Inspect codebase, git history, `public/img/bantu.png`, `design.md`, and outdated dependencies
- [x] Upgrade libraries (`nuxt` 4.7, `@nuxt/content` 3.17, `@nuxt/icon` 2.6, `@nuxt/image` 2.2, `nuxt-studio` 1.8, `@vueuse/*` 15.1, migrate `@nuxtjs/google-fonts` → `@nuxt/fonts`, native `node:sqlite` connector, move `onlyBuiltDependencies` to `pnpm-workspace.yaml`) and verify `pnpm run generate`
- [x] Redesign visual design system (`assets/css/base.css`, `public/favicon.svg`) rooted in the Bantu mask palette (burnt terracotta, verdigris teal, warm obsidian dark & warm parchment light, carved diamond lattice, proper light/dark theme switching)
- [x] Create bespoke components: `components/BantuMaskShowcase.vue`, `components/PatternDivider.vue`, `components/ThemeToggle.vue`, `composables/useTheme.ts`, `utils/blog.ts`
- [x] Upgrade `layouts/default.vue`, `pages/index.vue`, `components/QuestionsBubbles.vue`, `pages/blog/index.vue`, and `pages/blog/[...slug].vue`
- [x] Run `pnpm run generate` and visually verify all pages & interactions via `browser` subagent

## Verification Status
- `pnpm run generate`: PASS (Nuxt 4.7.0, 24 routes prerendered, zero errors)
- Browser visual & interactive audit (`http://localhost:3000`): PASS (Bantu mask hero + geometric halo, dark/light theme toggle, chronological blog sort, tag filter & reset, `/blog/telenor` active nav & image float spacing, zero console errors)
