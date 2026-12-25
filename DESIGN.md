# DESIGN.md — Academic Portfolio Design System

**Visual Style:** Swiss Grid Skeleton + Material 3 (M3) Expressive Nervous System.

**Primary Goal:** Make text effortless to read with flat editorial structure, semantic warmed-green `oklch` color roles, and spring-based interactive feedback across mobile, tablet, and desktop.

## 1. Design Rules

1. **Swiss Structure (Static):** Use flat surfaces, `rounded-2xl` (`20px`, M3 `CornerLargeIncreased`) portrait framing on the Home poster cover, and `1px` `outline-variant` dividers for lists instead of rounded bento card boxes.
2. **M3 Expressive Interaction (Dynamic):** Static containers stay calm and flat. Interactive controls (navigation pills, primary CTA buttons, copy buttons, theme toggle) use `rounded-full` (`9999px`) and morph to smaller radii on press with M3 Expressive spring curves.
3. **Restrained Motion:** Reserve motion for interactive spring feedback only, keeping the hero poster calm and distraction-free. Respect `prefers-reduced-motion: reduce` by collapsing spatial transitions.
4. **Strict M3 Navigation Color Roles:** Navigation regions always use `surface-container`. Active indicators use `secondary-container` with `on-secondary-container` icons and `secondary` vertical labels (`on-secondary-container` horizontal labels when expanded).

## 2. Color System and Tokens

`src/styles.css` defines all tokens with `oklch()`. Always use semantic Tailwind classes (`bg-surface`, `bg-surface-container`, `bg-primary-container`, `text-on-primary-container`, `text-on-surface`, `text-on-surface-variant`, `text-primary`). Do not hardcode hex colors inside components.

| Role | CSS Token | Light Mode | Dark Mode | Use |
| :--- | :--- | :--- | :--- | :--- |
| **Reading Canvas** | `--surface` | `oklch(0.985 0.004 140)` | `oklch(0.145 0.009 148)` | Selected work & correspondence body |
| **Navigation Shell** | `--surface-container` | `oklch(0.952 0.008 142)` | `oklch(0.205 0.012 145)` | Top app bar, bottom nav bar, left nav rail |
| **Cover Canvas** | `--hero-surface` | `var(--primary-container)` (`oklch(0.908 0.066 141)`) | `oklch(0.185 0.022 146)` | Full-bleed hero poster cover |
| **Cover Ink** | `--on-hero-surface` | `var(--on-primary-container)` (`oklch(0.240 0.085 146)`) | `var(--on-surface)` (`oklch(0.935 0.007 144)`) | Text, icons, and opacity hierarchy on cover |
| **Primary Ink** | `--on-surface` | `oklch(0.205 0.014 150)` | `oklch(0.935 0.007 144)` | Main headings, paper titles, primary values |
| **Muted Ink** | `--on-surface-variant` | `oklch(0.455 0.018 148)` | `oklch(0.720 0.014 145)` | Years, summaries, contact labels, inactive nav |
| **Primary Accent** | `--primary` | `oklch(0.525 0.148 144)` | `oklch(0.795 0.135 145)` | Primary CTA, links, OT glyph fill |
| **Hairline Border** | `--outline-variant` | `oklch(0.880 0.011 145)` | `oklch(0.285 0.014 146)` | `1px` dividers and rail border |

### Academic Venue Tokens
- **Conference:** `bg-venue-conference-soft` + `text-venue-conference-soft-foreground` (dot: `bg-venue-conference-swatch`)
- **Journal:** `bg-venue-journal-soft` + `text-venue-journal-soft-foreground` (dot: `bg-venue-journal-swatch`)
- **Working Paper:** `bg-venue-working-paper-soft` + `text-venue-working-paper-soft-foreground` (dot: `bg-venue-working-paper-swatch`)
- **Thesis:** `bg-thesis-soft` + `text-thesis-soft-foreground` (dot: `bg-thesis-swatch`)

## 3. Adaptive Breakpoints (M3)

Custom Tailwind v4 breakpoints in `src/styles.css`:

| M3 Tier | Width | Token | Navigation |
| :--- | :--- | :--- | :--- |
| **Compact** | `< 600px` | base | `64px` Small Top App Bar + `64px` Docked Bottom Flexible Nav Bar |
| **Medium** | `600–839px` | `m3-md:` (`37.5rem`) | `80px` Collapsed Left Navigation Rail (vertically centered items) |
| **Expanded** | `840–1199px` | `m3-exp:` (`52.5rem`) | `96px` Collapsed ↔ `240px` Expanded Left Navigation Rail |
| **Large** | `1200–1599px` | `m3-lg:` (`75rem`) | `96px` Collapsed ↔ `240px` Expanded Left Navigation Rail |
| **Extra-large** | `1600px+` | `m3-xl:` (`100rem`) | Same rail; content capped at `max-w-7xl` |

## 4. Typography & Motion

- **Hero Poster Display, UI & Body:** `Google Sans Flex Variable` (`font-sans`)
- **Reading Section Headings & Publication Titles:** `Newsreader Variable` (`font-heading`)
- **Tabular Numbers:** Use `tabular-nums` for years and counts.
- **Motion Utilities:** `m3-motion-interactive`, `m3-motion-popover`, `m3-motion-sheet`, `m3-motion-collapsible`, `m3-motion-sidebar` backed by M3 Expressive spring cubic-bezier fallbacks in `:root`.
