# Product

## Register

product

## Users

Just the site owner (solo use, no team or client viewers). This is both a working
analytics tool and a personal learning project — the goal is to understand how a
GA4-style dashboard is put together while getting a real tool out of it. The owner
runs a grave-maintenance and related-services business and needs the dashboard to
turn raw website-traffic data into decisions about the site (what content to invest
in, what to fix, what's working).

## Product Purpose

Visualize website traffic for the grave-maintenance services site — sourced from
GA4-shaped data (currently practice data seeded in Supabase: `ga4_engagement_daily`,
`ga4_top_pages_daily`, `ga4_events_daily`) — so the owner can make content and
business decisions from it. No single metric dominates: visits/sessions, time per
session, which pages get used, and where visitors leave the site all matter equally
and should be equally visible.

The dashboard is organized spatially rather than as a generic tile grid: an "office
building" metaphor where different rooms/floors correspond to different data
sections/topics (e.g. a traffic/lobby area, a content/pages room, an exits room). The
graveyard/tombstone visual theme (tombstones, graveyard areas as backdrop elements)
is the visual skin for this spatial navigation, echoing the business itself.

Success = opening the dashboard and immediately being able to say "here's how the
site is doing and here's what I should do about it" — not just a wall of numbers.

## Brand Personality

Solemn, dignified, quietly confident. Despite being a personal/practice project, it
doubles as a showcase piece (something the owner may demo to show what was learned),
so it should carry the same craft and polish as a real production tool — no
shortcuts, no placeholder feel.

Three words: **dignified, considered, quiet-confidence.**

## Anti-references

- **Cluttered spreadsheet/data-dump feel** — dense tables and raw numbers with no
  visual hierarchy or narrative. The whole point is turning data into a story, not
  reproducing a spreadsheet.
- **Cartoonish or "spooky Halloween" graveyard imagery** — no cutesy ghosts, pumpkins,
  or anything that trivializes the subject. Tombstones and graveyard areas should be
  rendered with the same respect as the real business's marketing site.
- **Generic SaaS analytics-dashboard clichés** — hero-metric tiles, identical KPI card
  grids, blue/purple gradients. The spatial office-building metaphor should replace
  the reflexive dashboard-template look, not sit on top of it.

## Design Principles

1. **Navigation is the information architecture.** The office-building/graveyard
   spatial metaphor isn't decoration applied after the fact — which "room" holds
   which metric should be the actual way the owner finds and understands data.
2. **Every number earns a decision.** A metric only belongs on the dashboard if it
   helps answer "what should I do next" — avoid vanity metrics or data shown just
   because it exists.
3. **Respect the subject matter.** Dignified and quiet over playful or macabre,
   consistently, even in secondary UI (empty states, loading, error copy).
4. **Practice-grade craft, production-grade execution.** Being a learning project is
   not a reason to cut corners — treat it as if it will be shown to others, because
   it will be.
5. **Numbers must be trustworthy by construction.** The underlying data has real
   pitfalls (site-wide totals vs. per-channel rows must never be summed together;
   rate metrics like bounce rate must be session-weighted, not naively averaged) —
   the visual design must make the correct reading obvious (e.g. clear labeling of
   "site-wide" vs. "by channel" views) rather than inviting misreadings.

## Accessibility & Inclusion

Standard WCAG AA. No additional accommodations specified.
