# Ruang Diskusi — Design System

## 0. Research Log

- Embedded refs: shortlisted `notion.md`, `minimalist-skill.md`, `linear.app.md` → picked `minimalist-skill.md` (Layer A) + `notion.md` (Layer B) because the brief explicitly calls for "warm editorial/productivity language inspired by Notion" with "warm neutral surfaces" and "one accent color." Notion's warm neutral scale (`#f6f5f4`, `#31302e`, `#615d59`, `#a39e98`) and whisper-border philosophy directly match the learner-facing Indonesian forum requirement. The minimalist-skill's anti-slop guardrails (no gradients, no heavy shadows, no generic Inter) prevent the default AI-SaaS drift.
- Skipped lanes: Lazyweb — no network access for curl-only research; Imagen drafts — not needed for a design-system contract task; `open-design` — curated set has a clear fit.

## 1. Atmosphere & Identity

A quiet study hall. Warm, patient, and focused — like a well-lit classroom where every learner feels welcome to speak. The signature is **tonal warmth**: surfaces separated by subtle warm-gray shifts rather than harsh borders, creating layers you feel more than see. Text is never cold black; it reads like ink on cream. The single accent color — warm amber — appears only where interaction happens: a button press, a selected filter, a focused input ring. Everything else breathes in muted neutrals.

## 2. Color

### Palette

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Surface/primary | `--surface-primary` | `#FFFFFF` | `#1A1917` | Main background |
| Surface/secondary | `--surface-secondary` | `#F6F5F4` | `#222120` | Cards, panels, alternating sections |
| Surface/elevated | `--surface-elevated` | `#FFFFFF` | `#2A2927` | Modals, popovers, dropdowns |
| Surface/warm | `--surface-warm` | `#FBFAF8` | `#2E2D2B` | Hero backgrounds, featured panels |
| Text/primary | `--text-primary` | `#1C1917` | `#FAF9F8` | Headlines, body text |
| Text/secondary | `--text-secondary` | `#57534E` | `#A8A49E` | Captions, descriptions, metadata |
| Text/tertiary | `--text-tertiary` | `#8C8681` | `#6B6560` | Disabled, muted, placeholder |
| Border/default | `--border-default` | `#E7E5E4` | `#3D3B39` | Dividers, card outlines, inputs |
| Border/subtle | `--border-subtle` | `#F0EDEB` | `#2A2826` | Soft separations, inner borders |
| Accent/primary | `--accent-primary` | `#D97706` | `#F59E0B` | CTAs, links, selected filters, focus rings |
| Accent/hover | `--accent-hover` | `#B45309` | `#D97706` | Hover state for accent elements |
| Accent-bg | `--accent-bg` | `rgba(217,119,6,0.1)` | `rgba(245,158,11,0.15)` | Accent background fills |
| Status/success | `--status-success` | `#16A34A` | `#22C55E` | Confirmations, positive indicators |
| Status/warning | `--status-warning` | `#D97706` | `#F59E0B` | Cautions, attention indicators |
| Status/error | `--status-error` | `#DC2626` | `#EF4444` | Errors, destructive actions |
| Status/info | `--status-info` | `#2563EB` | `#3B82F6` | Informational badges |

### Rules
- Surface hierarchy creates depth through tonal shifts (warm white → warm gray → warm dark), not shadows or borders where possible.
- Accent (`--accent-primary`) is used ONLY for interactive elements: buttons, selected filter states, focus rings, link text. Never decorative.
- Never introduce a color not in this table. Extend the table first.
- One accent color only: warm amber. No second accent palette.

## 3. Typography

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Display | 40px / 2.5rem | 700 | 1.1 | -0.02em | Page hero title |
| H1 | 32px / 2rem | 700 | 1.2 | -0.015em | Section headers |
| H2 | 24px / 1.5rem | 600 | 1.3 | -0.01em | Subsection headers |
| H3 | 20px / 1.25rem | 600 | 1.4 | 0 | Card titles, thread titles |
| Body/lg | 18px / 1.125rem | 400 | 1.6 | 0 | Lead paragraphs, intro text |
| Body | 16px / 1rem | 400 | 1.6 | 0 | Default reading text |
| Body/sm | 14px / 0.875rem | 400 | 1.5 | 0 | Secondary info, comments |
| Caption | 12px / 0.75rem | 500 | 1.4 | 0.02em | Labels, metadata, timestamps |
| Overline | 11px / 0.6875rem | 600 | 1.3 | 0.08em | Section labels, uppercase headers |

### Font Stack
- Primary: `system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- Mono: `ui-monospace, Consolas, 'Liberation Mono', Menlo, monospace`

### Rules
- Max 2 font families per project (sans + mono).
- Body text never below 14px.
- Headings that wrap to 4+ lines are too large — use `clamp()`.
- Body text color uses `--text-primary` (warm near-black), never pure `#000000`.

## 4. Spacing & Layout

### Base Unit
All spacing derives from a base of **4px**.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight: icon-to-label gap |
| `--space-2` | 8px | Compact: list items, inline groups |
| `--space-3` | 12px | Default: form field padding |
| `--space-4` | 16px | Standard: card padding, section inner |
| `--space-5` | 20px | Comfortable: card padding (default) |
| `--space-6` | 24px | Generous: between card groups |
| `--space-8` | 32px | Separated: section breaks |
| `--space-10` | 40px | Page section vertical spacing |
| `--space-12` | 48px | Major section breaks |
| `--space-16` | 64px | Page-level vertical rhythm |
| `--space-20` | 80px | Hero spacing |
| `--space-24` | 96px | Maximum section separation |

### Grid
- Max content width: **1280px**
- Column system: single-column on mobile, multi-column on tablet/desktop as needed
- Breakpoints: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px
- Responsive behavior: 375px (mobile), 768px (tablet), 1280px (desktop)

### Rules
- Tokenize design intent — spacing steps, content width, gutters, section gaps. Keep browser mechanics raw: `auto`, `%`, `min-content`, `clamp()`, viewport units.
- Asymmetric spacing is intentional, not accidental — document why.
- Mobile-first: base styles for 375px, then `@media (min-width: 768px)` and `@media (min-width: 1280px)` for larger layouts.

## 5. Components

### AppShell
- **Structure**: Sticky top navbar + scrollable main content area + optional footer. Wraps all pages.
- **Variants**: default (navbar + content), compact (no navbar), with-sidebar (nav + content grid)
- **Spacing**: `px-4 sm:px-6 lg:px-8` horizontal; `py-4` navbar; `flex-1` for scrollable content
- **States**: default, scrolled (subtle shadow addition)
- **Accessibility**: `role="banner"` on navbar, skip-to-content link, `sticky top-0 z-50`
- **Motion**: navbar shadow appears on scroll (transition-shadow 200ms)
- **Layout**: shell primitive — fixed header, flexible scrollable body
- **Scroll owner**: main content area scrolls; navbar stays pinned

### PageHeader
- **Structure**: Heading (H1/H2) + optional subtitle/description + optional action button group
- **Variants**: default (heading + desc), with-actions (heading + desc + buttons), minimal (heading only)
- **Spacing**: `mb-6` bottom margin; heading `mb-2`; description `mb-4`
- **States**: default
- **Accessibility**: proper heading hierarchy (h1 > h2 > h3), no skipped levels
- **Motion**: none (static)
- **Layout**: stack (vertical)

### ThreadCard
- **Structure**: Avatar + author info (name, date) + category badge + title + body preview + vote/comment actions
- **Variants**: default (full card), compact (title + meta only), featured (larger, elevated)
- **Spacing**: `p-5` card padding; `gap-3` between avatar and info; `mt-4` for action bar
- **States**: default, hover (subtle shadow intensification), active (scale 0.98 on vote button), focus (visible ring on interactive elements)
- **Accessibility**: `role="article"`, keyboard-navigable via Link, aria-label with thread title and author
- **Motion**: hover shadow transition 200ms; vote button scale 150ms ease-out
- **Layout**: stack (vertical flow with action bar at bottom)

### CommentItem
- **Structure**: Avatar + author name + timestamp + comment body + reply/vote actions
- **Variants**: default (single comment), nested (reply under parent), compact (avatar + body only)
- **Spacing**: `p-4` padding; `gap-3` avatar-to-content; `mt-3` between comments
- **States**: default, hover (background shift to `--surface-warm`), focus (ring on reply button)
- **Accessibility**: `role="comment"`, nested comments use `aria-level`
- **Motion**: none for static; hover transition 150ms
- **Layout**: stack with optional nested indent (`ml-8` or `border-l-2`)

### CategoryFilter
- **Structure**: Horizontal scrollable row of filter chips; "All" chip first, then category chips
- **Variants**: default (horizontal wrap), vertical (sidebar), compact (icon-only)
- **Spacing**: `gap-2` between chips; `my-4` vertical margin; `px-3 py-1.5` chip padding
- **States**: default (outline), selected (filled with `--accent-bg` text `--accent-primary`), hover (border color shifts), active (scale 0.97)
- **Accessibility**: `role="tablist"`, each chip `role="tab"` with `aria-selected`, keyboard arrow navigation
- **Motion**: chip fill transition 200ms ease-out; scale on active 150ms
- **Layout**: cluster (horizontal flex-wrap)

### LeaderboardRow
- **Structure**: Rank badge + avatar + name + role/description + karma score
- **Variants**: default (full row), compact (rank + avatar + name + score), highlighted (top 3 with special treatment)
- **Spacing**: `p-3.5` padding; `gap-3` between elements; `flex items-center`
- **States**: default, hover (background shift to `--surface-warm`), top-1/2/3 (special accent treatment)
- **Accessibility**: `role="listitem"`, rank announced via `aria-label`
- **Motion**: hover background transition 150ms
- **Layout**: horizontal flex row

### FormField
- **Structure**: Label + input/textarea/select + helper text + error message
- **Variants**: text, email, password, textarea, select; sizes: sm, default, lg
- **Spacing**: `mb-4` field group; `mb-1` label; `mb-2` helper text; input padding `px-3 py-2`
- **States**: default (border `--border-default`), focus (border `--accent-primary` + ring), error (border `--status-error`), disabled (background `--surface-secondary`, text `--text-tertiary`), loading (spinner + opacity reduction)
- **Accessibility**: `<label>` with `for` attribute matching input `id`; `aria-invalid` on error; `aria-describedby` for helper/error text; visible focus ring
- **Motion**: border/color transitions 150ms ease-out
- **Layout**: stack (label above input)

### Button
- **Structure**: Label text (or icon + text); optionally with loading spinner or icon
- **Variants**: primary (filled `--accent-primary` bg, white text), secondary (filled `--surface-secondary` bg, `--text-primary` text), outline (`--border-default` border, transparent bg), ghost (transparent, `--text-primary` text), destructive (`--status-error` bg)
- **Sizes**: sm (`px-3 py-1.5 text-sm`), default (`px-4 py-2 text-base`), lg (`px-6 py-3 text-lg`)
- **Spacing**: `inline-flex items-center justify-center gap-2`; border-radius `6px`
- **States**: default, hover (opacity 0.9 or `--accent-hover`), active (scale 0.97), focus (2px solid `--accent-primary` ring with offset), disabled (opacity 0.5, cursor-not-allowed), loading (spinner replaces text, opacity 0.7)
- **Accessibility**: `role="button"`, `aria-disabled` when disabled, `aria-busy` when loading, keyboard Enter/Space activation
- **Motion**: hover 150ms ease-out; active scale 100ms; focus ring 100ms; loading spinner 600ms infinite
- **Layout**: inline-flex; `cursor-pointer` on all interactive variants

### StatusPanel
- **Structure**: Icon/indicator + title + description + optional action; used for loading, empty, error, and success states
- **Variants**: loading (spinner + "Loading..."), empty (illustration/icon + "No results yet" + CTA), error (warning icon + error message + retry button), success (check icon + confirmation message)
- **Spacing**: `p-6` panel padding; `gap-4` between icon and text; `text-center` alignment
- **States**: loading (animated spinner), empty (static), error (static with retry), success (static with check)
- **Accessibility**: `role="status"` for loading/success; `role="alert"` for error; `aria-live="polite"` for dynamic updates
- **Motion**: fade-in 300ms ease-out on mount; spinner rotation 800ms linear
- **Layout**: stack (vertical center)

### Avatar
- **Structure**: Image (or fallback initials) in circular container; optional status indicator (online/offline/badge)
- **Variants**: sizes: xs (`w-6 h-6`), sm (`w-8 h-8`), default (`w-10 h-10`), lg (`w-12 h-12`), xl (`w-16 h-16`); shapes: circle (default), rounded (`rounded-lg`)
- **Spacing**: `border-2 border-[var(--border-subtle)]` by default; `object-cover` on image
- **States**: default, hover (border color shifts to `--accent-primary`), online (green ring indicator), offline (gray ring), busy (red ring)
- **Accessibility**: `alt` text describing the person; `role="img"` when decorative
- **Motion**: border-color transition 200ms
- **Layout**: inline-flex shrink-0; `flex-shrink-0`

## 6. Motion & Interaction

### Timing

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Micro | 100-150ms | ease-out | Button press, toggle, chip select |
| Standard | 200-300ms | ease-in-out | Panel open, tab switch, shadow appear |
| Emphasis | 400-600ms | cubic-bezier(0.16, 1, 0.3, 1) | Page entry, hero reveal |
| Scroll-driven | tied to scroll | linear | Reveal animations via IntersectionObserver |

### Rules
- Only animate `transform` and `opacity`. Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- Every interactive element has hover + active + focus states.
- Scroll-triggered animations use `IntersectionObserver`, not scroll listeners.
- Reduced motion: respect `prefers-reduced-motion` — disable non-essential animation, keep transitions minimal (50ms).
- GPU-composited only: `transform`, `opacity`, `filter`.
- No decorative micro-animations on non-interactive elements. Every motion maps to a real interaction or state change.

## 7. Depth & Surface

### Strategy
**Mixed** — tonal-shift for primary surface separation, whisper borders for component boundaries, subtle shadows for elevated elements.

### Tonal Shift
- `--surface-primary` (white) → `--surface-secondary` (warm gray `#F6F5F4`) → `--surface-warm` (warmer `#FBFAF8`) for section alternation
- No borders needed between tonal-shifted surfaces

### Whisper Borders
| Type | Value | Usage |
|------|-------|-------|
| Default | `1px solid var(--border-default)` | Cards, dividers, inputs |
| Subtle | `1px solid var(--border-subtle)` | Soft separations within cards |

### Shadows
| Level | Value | Usage |
|-------|-------|-------|
| Subtle | `0 1px 2px rgba(0,0,0,0.04)` | Cards at rest |
| Default | `0 2px 8px rgba(0,0,0,0.06)` | Elevated cards, dropdowns |
| Prominent | `0 8px 24px rgba(0,0,0,0.1)` | Modals, popovers |
| Focus | `0 0 0 2px var(--accent-primary)` | Keyboard focus on interactive elements |

### Rules
- Shadows are low-opacity only (never exceeding 0.1).
- Borders are whisper-weight (`1px solid rgba(0,0,0,0.08)` equivalent).
- Focus rings use `--accent-primary` with `2px solid` and `offset-2`.

## 8. Accessibility Constraints & Accepted Debt

### Constraints
- WCAG target: **2.1 AA** — contrast floor **4.5:1** for body text, **3:1** for large text.
- All interactive elements have visible focus indicators (`2px solid var(--accent-primary)` with `outline-offset-2`).
- Full keyboard reachability: all interactive elements reachable via Tab, activated via Enter/Space.
- `prefers-reduced-motion` respected: disable all non-essential animation, reduce transitions to 50ms.
- Semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>`, `<button>`, `<label>`, `<input>`, `<textarea>` used correctly.
- `aria-label`, `aria-describedby`, `aria-invalid`, `aria-live` used where appropriate.
- Color is never the sole indicator — icons or text accompany status colors.
- Touch targets minimum 44x44px on mobile.
- `lang="id"` on `<html>` for Indonesian content.

### Accepted Debt
| Item | Location | Why accepted | Owner / Exit |
|------|----------|--------------|--------------|
| Dark mode CSS variables defined in `src/index.css` but not fully mapped to all new tokens | `src/index.css` | Existing dark mode uses `--accent: #c084fc` (purple); migration to warm amber pending component refactor | Phase 2: update `src/index.css` dark mode `--accent` to `#D97706` variant |
| `src/index.css` still contains `--accent: #aa3bff` (purple) | `src/index.css` | CSS variables not yet migrated; DESIGN.md tokens are the source of truth for new components | Phase 2: replace all `--accent` references with `--accent-primary` |
| Existing components (Navbar, ThreadItem, etc.) use `lucide-react` icons not in `package.json` | `src/components/` | Icon library dependency not installed; components will be rewritten to use inline SVGs or a confirmed dependency | Phase 2: install `lucide-react` or migrate to inline SVGs |
| `react-router` import bug (`from 'react-router'` instead of `from 'react-router-dom'`) | `src/App.jsx`, `src/main.jsx`, `src/components/Navbar.jsx` | Pre-existing import bug; out of scope for design-system task | Phase 2: fix imports |
| No `src/data/mockData.js` yet | `src/data/` | Mock data not created; design system is complete, data layer is Phase 2 | Phase 2: create mock data |
