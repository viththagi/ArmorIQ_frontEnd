# ArmorIQ Landing Page

Revamp of the [armoriq.ai](https://armoriq.ai) landing page — a cryptographic firewall for AI agents.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build:

```bash
npm run build
npm run start
```

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first config in `app/globals.css` via `@theme`)
- GSAP 3 + `@gsap/react` (`useGSAP`) + ScrollTrigger
- Sunflower via `next/font/google` (300/500/700); Geist Mono via `next/font/local` (variable woff2 in [`app/fonts/`](app/fonts/)) — see note below

No component libraries. All UI is hand-rolled in `components/`.

## Design and animation decisions

**Visual motif: the signed intent hash.** ArmorIQ's actual mechanism is a cryptographic policy that gets verified on every tool call, so the *signed hash* (e.g. `0xa3f…e2b`) is used as the recurring visual anchor — it appears in the hero verdict log, on the Platform connector pill, and as a badge above the ArmorIQ column in the comparison table. One repeating signature is more honest than three unrelated metaphors.

**Hero animation: SVG, not DOM.** The agents → gate → tools scene is rendered inside a single `viewBox="0 0 800 440"` SVG so positions stay pixel-perfect at every breakpoint without recomputing on resize. A master GSAP timeline with `repeat: -1` orchestrates six pills: each fades in at the agent, traverses to the gate, pauses for a scan, then either passes through to the tool (allow) or scales down and rotates out (deny). A continuous `gate-beam` rect oscillates vertically inside the gate as a scan beam, and synchronized "gate flash" rects briefly tint the gate green or red on each verdict — the verdict log row of the same index highlights at the same instant. The whole loop tells the product story without copy.

**Scroll-triggered animations.** Three sections beyond Hero use ScrollTrigger:
- **Problem** — a vertical "kill chain" rail fills with primary color in proportion to scroll progress (`scrub`-driven), with each failure-mode card revealing as it enters the viewport. The rail terminates at a small "kill chain stops here · ArmorIQ gate" callout — the same gate motif from Hero, used as punctuation.
- **Platform** — the three-step flow draws its connecting dashed line in via `stroke-dashoffset`, step cards stagger in, and a hash pill (`0xa3f…e2b`) loops between them once the section enters view, reusing the pill component from Hero.
- **Differentiation** — comparison rows reveal in sequence and the highlight column (ArmorIQ) scales in last. Every checkmark is a path animated via `getTotalLength()` + `stroke-dashoffset` so it visibly *draws* rather than fading.

**Brand palette extensions.** I added `surface` / `surface-2` / `stroke` neutrals plus a single `success` / `danger` pair. The success/danger pair is justified by the product itself — the page literally visualizes allow/deny verdicts, so a pure-orange-only palette would either confuse the semantics or require alternative colors anyway. Primary orange remains the only brand color used for emphasis (CTAs, hash pills, the highlight column, scan beam).

**Typography.** Sunflower handles all body and display copy. Geist Mono is reserved for technical labels — verdict logs, hashes, code snippets, eyebrow tags, stat labels. The mono font does most of the heavy lifting to make the page feel like a developer security tool rather than a marketing page. *Note:* Geist Mono is not in the `next/font/google` font catalog for Next.js 14.x (it was added in Next 15), so the assignment-spec instruction to load it via `next/font/google` couldn't be honored verbatim. Instead, the variable woff2 is shipped in [`app/fonts/`](app/fonts/) and loaded via `next/font/local` — same rendering, same CSS variable name (`--font-geist-mono`), no CDN dependency. Sunflower remains on `next/font/google` as specified.

**Responsiveness.** Mobile nav is a state-driven slide-down with `body` scroll lock and an animated hamburger → close icon. Hero's 12-column desktop grid collapses to a single column under `lg`, and the SVG stage scales naturally via `viewBox`. The Differentiation table gets horizontal scroll under `md` (with the highlight column underlay only shown on desktop). Tested at 375px and 768px.

## Project structure

```
app/
  layout.tsx     # fonts, metadata, html shell
  page.tsx       # composes all sections
  globals.css    # @import tailwindcss + @theme tokens + utilities
components/
  Logo.tsx
  Nav.tsx        # mobile nav with body scroll lock
  Footer.tsx
  sections/
    Hero.tsx           # SVG gate animation + verdict log (mandatory redesign)
    Problem.tsx        # scroll-driven kill chain rail (redesigned)
    Platform.tsx       # three-step signed-intent flow (redesigned)
    Differentiation.tsx# comparison table with drawing checks (redesigned)
    TrustBar.tsx
    FAQ.tsx
    CTA.tsx
lib/
  gsap.ts        # registers ScrollTrigger + useGSAP once
```

## Notes

- All `useGSAP` calls scope to the section's root ref so animations clean up on unmount.
- `useGSAP` is registered as a plugin so its hook-based context tracking works alongside ScrollTrigger.
- No `any` types. No external icon library — every glyph is an inline SVG.
