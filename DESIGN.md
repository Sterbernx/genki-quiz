# DESIGN.md - Genki L1–L3 Studio (単語帳)

## Context (from discovery)

- Artifact type: Functional study application (flashcards, multi-mode quiz, vocabulary ledger)
- Positioning: Focused, tactile consumer study tool for a Polish learner studying Genki I (Lessons 1–3)
- Audience: User's brother (beginner Japanese learner) | Primary action: Drill and master all 170 Genki L1–L3 vocabulary items quickly on desktop or phone
- Adjectives: tactile, disciplined, legible, brisk, authentic
- Visual word translations:
  - tactile -> crisp archival paper surface, subtle 1px ink rules, physical index-card edge and rotated hanko stamp seal
  - disciplined -> asymmetric 2-column studio rail + canvas, strict spacing scale, zero decorative clutter
  - legible -> generous Japanese kana/kanji sizing in Shippori Mincho paired with Plus Jakarta Sans for Polish diacritics
  - brisk -> instant keyboard shortcuts, fast 220ms cubic-bezier transitions, zero lag between quiz questions
  - authentic -> vertical Japanese lesson spine markers (第一課/第二課/第三課), red vermilion hanko mastery seal, accurate Genki dialogue markers
- Aesthetic essence (3 words): ink, paper, stamp
- Single-minded proposition: A calm, razor-sharp Japanese stationery study desk where memorizing 170 Genki words feels like flipping real printed index cards.
- References: admire Muji stationery index cards (restraint, structural hairline rules), Japanese editorial book design (Shippori Mincho hierarchy, vertical index labels); avoid generic Duolingo gamification clutter, purple AI gradients, nested cards-in-cards.
- Mode: Both (Light washi default + designed dark sumi-ink mode) | Density: Balanced
- Constraints: Static zero-build HTML/CSS/JS for instant GitHub Pages deployment, WCAG 2.2 AA contrast in both modes, Polish UI with PL / EN / PL+EN meaning toggle, full keyboard operability.

## Aesthetic

- Direction: Japanese Editorial Stationery (Sumi & Hanko Studio)
- Defining trait: Structural 1px ink hairlines and paper-sheet surfaces organizing an asymmetric Rail + Study Canvas layout without diffuse drop-shadow soup.
- Signature move: Rotated square vermilion **Hanko Seal (`済` / `正` / `誤`)** stamped on mastered flashcards and quiz verdicts, paired with a vertical Japanese lesson index label (`第一課` / `第二課` / `第三課`).

## Typography

- Display / Japanese Primary: `Shippori Mincho`, `Noto Serif JP`, serif | source: Google Fonts | license: OFL
- Body / Polish UI: `Plus Jakarta Sans`, `Noto Sans JP`, sans-serif | source: Google Fonts | license: OFL
- Mono / Romaji, Stats, Shortcuts: `JetBrains Mono`, monospace | source: Google Fonts | license: OFL
- Scale: ratio 1.25 (Major Third), base 16px

| step | size | line-height | use |
| --- | --- | --- | --- |
| jp-hero | 48px (clamp 2.25rem–3.5rem) | 1.2 | Flashcard front / quiz Japanese prompt |
| h1 | 28px (1.75rem) | 1.25 | Active studio view title |
| h2 | 20px (1.25rem) | 1.35 | Section / summary headings |
| body | 16px (1rem) | 1.55 | Meanings, quiz options, controls |
| small | 14px (0.875rem) | 1.45 | Rail labels, metadata, filter chips |
| caption | 12px (0.75rem) | 1.4 | Keyboard shortcut hints, grammar notes |

- Weights: 400 / 500 / 600 / 700 | Measure: max 65ch | Tracking notes: Japanese Mincho at 0.02em for clear kana separation; Latin display at -0.015em; tabular-nums on all counters and scores.

## Color

- Strategy: Grounded in Japanese sumi ink on archival paper with vermilion shu-iro hanko accent. Completely avoids the generic indigo/violet AI band.
- Distribution: 60% archival paper neutrals / 30% sumi ink & warm stone surfaces / 10% vermilion hanko accent.
- Palette (Light Mode, OKLCH | hex fallback):
  - bg: `oklch(0.968 0.007 82)` | `#f4f1ea`
  - surface: `oklch(0.994 0.003 82)` | `#fdfcf9`
  - surface-subtle: `oklch(0.946 0.009 80)` | `#ece7dd`
  - fg: `oklch(0.20 0.012 255)` | `#181b22`
  - muted: `oklch(0.45 0.014 255)` | `#565c69`
  - border: `oklch(0.86 0.01 80)` | `#d4cfc4`
  - border-strong: `oklch(0.75 0.012 80)` | `#b2aba0`
  - accent: `oklch(0.52 0.195 27)` | `#bf3222`
  - accent-hover: `oklch(0.45 0.19 27)` | `#a12719`
  - accent-soft: `oklch(0.94 0.032 27)` | `#f9e4e1`
  - accent-fg: `oklch(0.99 0.003 80)` | `#fdfbf8`
  - success: `oklch(0.46 0.125 148)` | `#296b43`
  - success-soft: `oklch(0.93 0.032 148)` | `#e1f2e7`
  - warning: `oklch(0.55 0.135 72)` | `#9a6914`
  - warning-soft: `oklch(0.94 0.035 75)` | `#f6ecd6`
  - error: `oklch(0.52 0.195 27)` | `#bf3222`
  - error-soft: `oklch(0.94 0.032 27)` | `#f9e4e1`

## Dark mode (designed, not inverted)

- Base bg: `oklch(0.165 0.01 255)` | `#12141a` (sumi charcoal, not pure black)
- Surface (step +0.05L): `oklch(0.215 0.012 255)` | `#1c1f27`
- Surface-subtle (step +0.09L): `oklch(0.255 0.014 255)` | `#252933`
- fg: `oklch(0.935 0.007 82)` | `#ece9e2` (off-white, not pure white)
- muted: `oklch(0.71 0.012 255)` | `#9fa5b2`
- border: `oklch(0.32 0.014 255)` | `#353a46` (lighter than surface)
- border-strong: `oklch(0.43 0.015 255)` | `#525866`
- accent: `oklch(0.66 0.165 27)` | `#df5e4e` (lighter, desaturated vermilion)
- accent-hover: `oklch(0.72 0.155 27)` | `#eb7364`
- accent-soft: `oklch(0.27 0.055 27)` | `#3a2220`
- accent-fg: `oklch(0.15 0.01 255)` | `#111318`
- success: `oklch(0.68 0.12 148)` | `#5eb37e`
- success-soft: `oklch(0.26 0.045 148)` | `#1f3327`
- warning: `oklch(0.75 0.12 75)` | `#d4a246`
- warning-soft: `oklch(0.28 0.045 75)` | `#362c1c`

## Spacing, radius, shadow

- Spacing base: 4px (scale: 4, 8, 12, 16, 20, 24, 32, 40, 48px)
- Radius: 6px (`--radius-sm` for cards, buttons, inputs) and 999px (`--radius-pill` for chips/tags)
- Shadow approach: Defined edge ONLY (`1px solid var(--border)`). Physical index cards add a crisp 2px solid bottom ledge (`box-shadow: 0 2px 0 var(--border-strong)`) with zero blur.

## Layout and composition

- Grid: Asymmetric 2-column studio shell on desktop (`288px` sticky left rail + `1fr` spacious study canvas, max shell width 1280px). Single-column mobile-first stack below `960px` with collapsible filter drawer.
- Spacing rhythm: Tight 8px–12px inside control groups; generous 24px–32px between workspace zones.
- Signature layout move: Persistent left Study Rail with live mastery gauge and lesson/category filters beside a distraction-free Study Canvas anchored by the physical flashcard / quiz sheet.
- Density: Balanced; Vocabulary Ledger uses crisp compact table rows with tabular numerals.
- Breakpoints: `640px`, `960px`

## Components and states

- Button hierarchy: Primary filled (`--accent` / `--fg` ink), Secondary outlined (`1px solid var(--border-strong)`), Tertiary ghost text. Every button specifies hover, active (`translateY(1px)`), focus (`0 0 0 3px var(--focus-ring)`), disabled (`opacity: 0.45`), and selected (`aria-pressed="true"`).
- Inputs: Explicit `<label>` elements, inline validation feedback preserving user input on wrong typing answers.
- Tables (Vocabulary Ledger): Text left-aligned, lesson/status right-aligned, tabular numerals, hairline row dividers.
- Empty/error states: Clear actionable message + one-click "Resetuj filtry" button when a filter combination yields 0 words.
- Focus ring: `0 0 0 3px color-mix(in oklch, var(--accent) 35%, transparent)` via `box-shadow` (never removed).

## Motion

- Duration scale: fast `120ms`, normal `220ms`, flip `380ms`
- Easing: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
- What animates: `transform` and `opacity` only (3D card flip `rotateY`, stamp entrance `scale` + `opacity`).
- Reduced motion: `@media (prefers-reduced-motion: reduce)` swaps 3D card flip and stamp scale for crisp opacity crossfades.

## Iconography

- Set: Custom unified inline SVG set on a 24x24 grid, `1.75px` stroke, round caps and joins, zero emojis used as UI icons.
- Icon-only buttons carry explicit `aria-label` and `title`.

## Accessibility

- Contrast: WCAG 2.2 AA (>= 4.5:1 body, >= 3:1 large text) verified across Light and Dark modes.
- Keyboard: Full keyboard support for flashcards (`Space`, `1`, `2`, `←`, `→`, `A`), multiple-choice quiz (`1`–`4`, `Enter`), typing quiz (`Enter`), and Escape to close mobile rail drawer.
- Targets: Minimum 40px–44px interactive touch targets.
- Color independence: Every status (mastered, review, correct, wrong, dialogue) combines icon + text label + border/shape, never color alone.

## Tokens (source of truth)

Adapter: Plain CSS custom properties in `styles.css` (`:root` and `[data-theme="dark"]`).

## Cards and surfaces

- Cards use `1px solid var(--border)`, `6px` radius, `20px`–`32px` internal padding. Zero nested cards-in-cards; internal sections use hairline horizontal dividers (`1px solid var(--border)`).

## Slop audit

- Date: 2026-12-21 | Result: pass (fixed 5 layout/CSS issues found during live browser QA)
- Notes: Verified live in browser at desktop (1280x800) and mobile (390x844), zero console errors, zero failed requests, zero horizontal overflow. Fixed `[hidden]` display specificity on quiz subviews, desktop rail close-button cascade, `"Wszystkie"` pill column width (`2fr 1fr 1fr 1fr`), dark-mode `color-scheme` scrollbar, and tab-switch scroll reset. All craft-layer, color-independence, keyboard-operability, and WCAG AA contrast checks pass in both light and dark modes.

## Changelog

- 2026-12-21: Initial DESIGN.md created from discovery answers (PL+EN meanings toggle, Japanese Editorial Stationery light + designed dark mode).
- 2026-12-21: Completed live browser QA audit and recorded layout/CSS fixes.
