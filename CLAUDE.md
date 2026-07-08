# Supabase / analytics data

This project's Supabase project (`katgittahfptjicnhnri`) contains **DUMMY analytics
data** — not a real website's — in `ga4_engagement_daily`, `ga4_top_pages_daily`,
`ga4_events_daily`. ~90 days, GA4-shaped, seeded from the class kit
(`ga4-dummy-kit/`). Always caveat to the user that it's practice data, not real traffic.

- `channel = ''` in `ga4_engagement_daily` is the all-traffic daily aggregate — use it
  for site-wide totals; use the named channels for channel breakdowns. Don't sum the
  aggregate row together with the channel rows (double-counts).
- `bounce_rate` is a percent (0-100); `avg_session_duration` is in seconds.
- Re-seeding: re-run `ga4-dummy-kit/seed.sql` via the Supabase `execute_sql` tool (it
  wipes and regenerates the three tables).
- `ga4-dummy-kit/README.md` is the metrics reference — the full menu of charts/metrics
  buildable from these tables, the stories baked into the data, and starter queries.
  Read it before proposing or building dashboard widgets.
- The data's built-in story: steady slow growth over 90 days, quieter weekends, and a
  traffic spike ~3 weeks ago from the blog post `/blog/how-i-built-this` doing well on
  `Organic Social`.

# Design Context

This project uses the Impeccable skill for design work. Read `PRODUCT.md` (strategy:
register, users, purpose, brand personality, anti-references) and `DESIGN.md`
("The Keeper's Office" design system: colors, typography, components, elevation)
before designing or touching UI. Both live at the project root.
