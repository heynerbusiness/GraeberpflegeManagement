---
name: Gräberpflege — The Keeper's Office
description: A caretaker's office at the edge of a quiet garden of stone — dignified, considered, grounded.
colors:
  ivy-deep: "#2d5a27"
  garden-green: "#3e7a35"
  fern-light: "#5a9e50"
  garden-pale: "#e8f5e2"
  weathered-stone: "#7a7a6e"
  stone-light: "#c8c8b8"
  parchment: "#f9f7f2"
  ink: "#1e2a1a"
  ink-soft: "#3a4a36"
  garden-mist: "#d8eed2"
  white: "#ffffff"
  chart-search: "#3e7a35"
  chart-direct: "#7a7a6e"
  chart-social: "#b8935a"
  chart-referral: "#5a7a8a"
  chart-email: "#6a4a5a"
  signal-caution: "#8a4a3a"
typography:
  display:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "normal"
  body:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "12px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  xxl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.garden-green}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "14px 35px"
  button-primary-hover:
    backgroundColor: "{colors.ivy-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "14px 35px"
  room-tile:
    backgroundColor: "{colors.garden-pale}"
    textColor: "{colors.ivy-deep}"
    rounded: "{rounded.md}"
    padding: "24px 28px"
  input-field:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
---

# Design System: The Keeper's Office

## 1. Overview

**Creative North Star: "The Keeper's Office"**

Picture a small office built into the edge of a graveyard's grounds-keeping building: a desk, a ledger, a window looking out over tended plots and old stone. The person who sits there isn't selling anything — they're the one who actually knows how the grounds are doing, and they check in every morning. That's this dashboard. It doesn't perform enthusiasm or urgency; it reports, quietly and precisely, so a real decision can follow.

The system inherits the marketing site's palette (garden greens, weathered stone, parchment cream, a single serif typeface) so the dashboard and the public site read as the same institution, not two different products glued together. What's new is the spatial idea at the center of this project: rooms, not tiles. The dashboard is organized like the office building itself — a lobby for overall traffic, a records room for page-level content, an exits hall for where visitors left — each rendered with a graveyard/tombstone visual vocabulary that echoes the business, never a generic SaaS card grid pretending to be a "widget."

This system explicitly rejects: cluttered spreadsheet density (numbers dumped with no hierarchy), cartoonish or Halloween-toned graveyard imagery, and the generic analytics-dashboard clichés of hero-metric tiles and identical KPI card grids.

**Key Characteristics:**
- Single inherited serif voice, carried over from the public site for institutional continuity
- Muted, low-saturation multi-hue palette for data series — considered, not a bright categorical rainbow
- Soft, ambient elevation (the same restrained shadow language as the marketing site) — never flat-void, never glassy
- Spatial navigation (rooms) as real information architecture, not decorative skin over a tile grid
- Refined, precise component edges — slightly tighter and more deliberate than the marketing site's warmer public-facing components

## 2. Colors

The palette is inherited directly from the public site (**Garden & Parchment**: cultivated garden greens against fine parchment neutrals) and extended with a muted, dignified set of data-series colors for the dashboard's charts.

### Primary
- **Garden Green** (#3e7a35): the site's one true accent — primary buttons, links, active states, and the "Organic Search" data series (the workhorse channel). Used deliberately, not everywhere.
- **Ivy Deep** (#2d5a27): hover/pressed states for the primary accent, and dark surfaces (nav, the "Warum wir" section) where the accent becomes the background itself.

### Secondary (data series only — used exclusively in charts, never as UI chrome)
- **Fern Light** (#5a9e50): secondary emphasis accents (e.g. the trust-checkmark circles); not a chart color.
- **Dried-Leaf Gold** (#b8935a) — Organic Social: bursty, social, slightly warmer.
- **Slate Path** (#5a7a8a) — Referral: cool, connective, a pathway between sites.
- **Dusk Plum** (#6a4a5a) — Email: small in volume, intimate in tone.
- **Weathered Stone** (#7a7a6e) — Direct: neutral, unadorned, no channel story to tell.

### Neutral
- **Parchment** (#f9f7f2): primary background — the page itself, and the "paper" every room sits on.
- **Garden Pale** (#e8f5e2): room/card surfaces — a step up from parchment, still quiet.
- **Stone Light** (#c8c8b8): borders and dividers (form fields, subtle rules).
- **Ink** (#1e2a1a): primary text, and the darkest surface (footer).
- **Ink Soft** (#3a4a36): secondary/supporting text.
- **Garden Mist** (#d8eed2): body text and secondary copy set against dark green surfaces (nav links, hero paragraph, trust-list copy). One canonical value going forward — the marketing site has several near-duplicate tints for this role; the dashboard consolidates to this single token.
- **White** (#ffffff): headline text on dark/photographic surfaces, and light-mode card backgrounds (the contact box).

### Named Rules
**The One Signal Rule.** `signal-caution` (#8a4a3a, a muted rust) exists for exactly one job: flagging something that needs attention (a page with an unusually high exit rate, a metric worth a second look). It never decorates a chart series and never appears more than once per screen.

**The Workhorse Rule.** Garden Green always represents Organic Search in charts, matching its role as the biggest, steadiest channel (per the underlying data's built-in story). Consistency here lets the eye learn the mapping once and reuse it dashboard-wide.

## 3. Typography

**Display Font:** Georgia (fallback: 'Times New Roman', serif)
**Body Font:** Georgia (fallback: 'Times New Roman', serif)
**Label Font:** Georgia, uppercase, tracked

**Character:** One serif voice throughout, carried over unchanged from the marketing site. It reads as considered and institutional rather than "app-like" — closer to a ledger or an annual report than a SaaS product. For dense numeric displays (metric tables, data grids), set `font-variant-numeric: tabular-nums` on the same serif rather than introducing a second typeface; this keeps figures aligned in columns without breaking the one-voice rule.

### Hierarchy
- **Display** (400, `clamp(1.6rem, 3.5vw, 2.3rem)`, 1.3): Room/section titles — "Lobby", "Records", "Exits" — the equivalent of the marketing site's `.section-title`.
- **Headline** (400, `clamp(2rem, 5vw, 3.4rem)`, 1.25): Reserved for a rare top-level moment (e.g. a dashboard welcome state); most screens won't need it.
- **Title** (bold, 1.15rem, 1.3): Card/room sub-headers and key metric labels.
- **Body** (400, 1rem, 1.7): Supporting copy, descriptions, insight callouts.
- **Label** (400, 0.8rem, 1.4, uppercase, 0.14em tracking): Section eyebrows, axis labels, table headers. Used sparingly — this is the one element closest to a "tell," so keep it to structural labels, not decoration.

### Named Rules
**The One Voice Rule.** No second typeface. Weight and size carry all the hierarchy; a serif system that starts pairing fonts for "variety" is the first step toward looking like every other AI-generated dashboard.

## 4. Elevation

Soft and ambient, inherited directly from the marketing site: shadows are diffuse, low-contrast, and appear mainly as a response to interaction (hover) rather than sitting permanently under every surface. Nothing is glassy or hard-edged; nothing floats without reason.

### Shadow Vocabulary
- **Ambient nav** (`box-shadow: 0 2px 12px rgba(0,0,0,0.25)`, deepening to `0 3px 18px rgba(0,0,0,0.35)` on scroll): the fixed top navigation's resting/scrolled states.
- **Button lift** (`box-shadow: 0 4px 18px rgba(0,0,0,0.3)`): primary buttons at rest; pairs with a 2px `translateY` lift on hover.
- **Room hover glow** (`box-shadow: 0 8px 28px rgba(62,122,53,0.18)`): room/card hover state — tinted with the brand green rather than neutral black, so the glow feels like it belongs to this palette specifically.
- **Panel shadow** (`box-shadow: 0 4px 24px rgba(0,0,0,0.08)`): larger surfaces that sit above the page (the contact box on the marketing site; the equivalent would be a modal or detail panel in the dashboard).

### Named Rules
**The Tinted Glow Rule.** Hover elevation on brand-colored surfaces (rooms, cards) uses a shadow tinted with `garden-green`, not generic black — reinforces the palette instead of graying it out.

## 5. Components

Buttons, rooms, and inputs share one register: refined and precise. Slightly tighter, more deliberate edges than the marketing site's warmer public-facing components — this is the internal instrument, not the storefront.

### Buttons
- **Shape:** 6px radius — a small, definite curve, not a pill.
- **Primary:** `garden-green` background, white text, `14px 35px` padding, letter-spacing 0.04em.
- **Hover:** background shifts to `ivy-deep`; lifts 2px; transition on background + transform only (no color-shifting text).
- **Secondary/Ghost:** not yet in use on the marketing site; if needed, use a 1px `stone-light` border with `ink-soft` text and no fill — never a second filled color.

### Room Tiles (signature component)
The dashboard's core structural unit, replacing the generic "card." A room represents one topic (traffic, content, exits) and is entered, not just glanced at.
- **Shape:** 10px radius, `garden-pale` background.
- **Structural accent:** a single top border in `garden-green` (4px) — inherited from the marketing site's `.card`, kept because it reads as a "door lintel" cue for the room metaphor, not decoration for its own sake.
- **Hover:** room-hover-glow shadow (tinted green), 3px lift.
- **Internal padding:** 24px 28px.
- **Don't nest a card inside a room.** One structural layer per room; metrics inside use typography hierarchy, not another bordered container.

### Inputs / Fields
- **Style:** `parchment` background, 1px `stone-light` border, 6px radius.
- **Focus:** border shifts to `garden-green`; no glow/ring, the color shift is the whole affordance.
- **Error/Disabled:** not yet defined on the marketing site — when needed, use `signal-caution` for error border/text, never red.

### Navigation
- Fixed top bar, `ivy-deep` at 92% opacity with a 6px backdrop blur; logo in white with a `fern-light` accent span; nav links in `garden-mist`, brightening to white on hover. For the dashboard, the same nav frame can carry room-switching links (Lobby / Records / Exits) in place of the marketing anchors.

## 6. Do's and Don'ts

### Do:
- **Do** treat rooms as real navigation — the room you're in determines what data you see, not a filter dropdown bolted onto a flat page.
- **Do** keep the data-series palette (garden-green, dried-leaf gold, slate path, dusk plum, weathered stone) muted and consistent — same channel, same color, every time it appears.
- **Do** use tabular-nums on the existing serif for any numeric table or metric grid, rather than adding a second typeface.
- **Do** tint hover shadows with garden-green on brand-colored surfaces (the Tinted Glow Rule).

### Don't:
- **Don't** build a cluttered spreadsheet dump — dense tables of raw numbers with no visual hierarchy. Every screen needs a clear "read this first" element.
- **Don't** use cartoonish or Halloween-toned graveyard imagery — no cutesy ghosts, pumpkins, or anything that trivializes the subject matter.
- **Don't** default to generic SaaS dashboard clichés: identical KPI card grids, hero-metric-number templates, or blue/purple gradients.
- **Don't** use gradient text, side-stripe borders beyond the room-tile's intentional top accent, or glassmorphism as decoration.
- **Don't** introduce a second typeface "for contrast" — the One Voice Rule holds even under data density pressure.
- **Don't** use red for caution/error states — `signal-caution`'s muted rust carries that role instead.
