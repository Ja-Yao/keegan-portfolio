# DESIGN.md — Academic Portfolio Design System

**Visual Style:** Swiss Grid Skeleton + Material 3 (M3) Expressive Nervous System.

**Primary Goal:** Make text effortless to read with flat editorial structure, semantic warmed-green `oklch` color roles, M3 adaptive panes, and spring-based interactive feedback across mobile, tablet, and desktop.

## 1. Design Rules

1. **Swiss Grid + Selective M3 Expressive Containment:** Multi-pane layouts (`/publications`) use explicit M3 `rounded-4xl` (`28px`) panes over a Swiss 12-column grid (`max-w-7xl`, `max-w-[60ch]` measure). Single-pane editorial routes (`/`, `/about`, and `CorrespondenceFooter`) sit directly on `bg-surface` (M3 implicit grouping with generous whitespace and `border-outline-variant` hairlines), reserving surface containers for elements that earn emphasis: Hero cover panes (`rounded-4xl bg-hero-surface`), segmented list tiles (`bg-surface-container-low`, `2px` `gap-0.5`, `16px` outer / `4px` inner corners; `12px` hover / `16px` press corner morph on interactive rows), and the Dissertation spotlight (`rounded-2xl bg-secondary-container`).
2. **M3 Expressive Interaction (Dynamic):** Static containers stay calm and flat. Interactive controls (navigation pills, primary CTA buttons, copy buttons, theme toggle, filter chips) use `rounded-full` (`9999px`) and morph to `rounded-md` (`8px`, small controls) or `rounded-lg` (`12px`, large CTAs) on press with M3 Expressive spring curves. Keep interactive touch targets `>= 44×44px` (`48dp` target best practice).
3. **Full-Rounded Venue Tags:** Use `<VenueTag>` (`rounded-full` pill + semantic swatch dot) across Home, Publications list, and Publication detail.
4. **Restrained Motion:** Reserve motion for interactive spring feedback only, keeping the hero poster calm and distraction-free. Use damping-`1.0` effects curves for opacity/color/collapsible height and honor `prefers-reduced-motion: reduce`.
5. **Strict M3 Navigation Color Roles:** Navigation regions always use `surface-container`. Active indicators use `secondary-container` with `on-secondary-container` icons and `secondary` vertical labels (`on-secondary-container` horizontal labels when expanded).

## 2. Color System and Tokens

`src/styles.css` defines all tokens with `oklch()`. Always use semantic Tailwind classes (`bg-surface`, `bg-surface-container`, `bg-primary-container`, `text-on-primary-container`, `text-on-surface`, `text-on-surface-variant`, `text-primary`). Do not hardcode hex colors inside components.

| Role | CSS Token | Light Mode | Dark Mode | Use |
| :--- | :--- | :--- | :--- | :--- |
| **Reading Canvas** | `--surface` | `oklch(0.985 0.004 140)` | `oklch(0.145 0.009 148)` | Selected work & correspondence body |
| **Navigation Shell** | `--surface-container` | `oklch(0.952 0.008 142)` | `oklch(0.205 0.012 145)` | Top app bar, bottom nav bar, left nav rail |
| **Cover Canvas** | `--hero-surface` | `var(--primary-container)` (`oklch(0.908 0.066 141)`) | `oklch(0.200 0.036 146)` | Full-bleed hero poster cover |
| **Cover Ink** | `--on-hero-surface` | `var(--on-primary-container)` (`oklch(0.240 0.085 146)`) | `var(--on-surface)` (`oklch(0.935 0.007 144)`) | Text, icons, and opacity hierarchy (`>= 75%` for small text) on cover |
| **Primary Ink** | `--on-surface` | `oklch(0.205 0.014 150)` | `oklch(0.935 0.007 144)` | Main headings, paper titles, primary values |
| **Muted Ink** | `--on-surface-variant` | `oklch(0.455 0.018 148)` | `oklch(0.720 0.014 145)` | Years, summaries, contact labels, inactive nav |
| **Primary Accent** | `--primary` | `oklch(0.495 0.148 144)` | `oklch(0.795 0.135 145)` | Primary CTA, links, OT glyph fill |
| **UI Boundary** | `--outline` | `oklch(0.580 0.016 146)` | `oklch(0.535 0.016 145)` | Outlined controls & inputs (`>= 3:1` against surfaces) |
| **Hairline Border** | `--outline-variant` | `oklch(0.880 0.011 145)` | `oklch(0.285 0.014 146)` | `1px` dividers and rail border |

### Academic Venue Tokens
- **Conference:** `bg-venue-conference-soft` + `text-venue-conference-soft-foreground` (dot: `bg-venue-conference-swatch`)
- **Journal:** `bg-venue-journal-soft` + `text-venue-journal-soft-foreground` (dot: `bg-venue-journal-swatch`)
- **Working Paper:** `bg-venue-working-paper-soft` + `text-venue-working-paper-soft-foreground` (dot: `bg-venue-working-paper-swatch`)
- **Thesis:** `bg-thesis-soft` + `text-thesis-soft-foreground` (dot: `bg-thesis-swatch`)

## 3. Adaptive Breakpoints (M3)

Custom Tailwind v4 breakpoints in `src/styles.css` (applied uniformly across all routes including `/publications`):

| M3 Tier | Width | Token | Navigation & Panes |
| :--- | :--- | :--- | :--- |
| **Compact** | `< 600px` | base | `64px` Small Top App Bar + `64px` Docked Bottom Flexible Nav Bar; single pane |
| **Medium** | `600–839px` | `m3-md:` (`37.5rem`) | `80px` Collapsed Left Navigation Rail (`Papers`); single pane |
| **Expanded** | `840–1199px` | `m3-exp:` (`52.5rem`) | `96px` Collapsed ↔ `240px` Expanded Rail; two-pane list-detail on `/publications` |
| **Large** | `1200–1599px` | `m3-lg:` (`75rem`) | `96px` Collapsed ↔ `240px` Expanded Rail; two-pane list-detail |
| **Extra-large** | `1600px+` | `m3-xl:` (`100rem`) | Same rail; content capped at `max-w-7xl` |

## 4. Typography & Motion

- **Hero Poster Display, UI & Body:** `Google Sans Flex Variable` (`font-sans`)
- **All Section Headings & Publication/Academic Titles:** `Newsreader Variable` (`font-heading`), capped at `font-medium` (`500`). Never use `font-bold` (`700`) on headings.
- **Tabular Numbers:** Use `tabular-nums` for years and counts.
- **Motion Utilities:** `m3-motion-interactive`, `m3-motion-popover`, `m3-motion-sheet`, `m3-motion-collapsible`, `m3-motion-sidebar` backed by M3 Expressive spring cubic-bezier fallbacks in `:root`.
