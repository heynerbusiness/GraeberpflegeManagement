import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabase = createClient(
  'https://katgittahfptjicnhnri.supabase.co',
  'sb_publishable_vO9pyzg6b4JNwq52QeazGw_sjX-3WkK'
);

const COLORS = {
  search: '#3e7a35',
  direct: '#7a7a6e',
  social: '#b8935a',
  referral: '#5a7a8a',
  email: '#6a4a5a',
  ink: '#1e2a1a',
  inkSoft: '#3a4a36',
  stoneLight: '#c8c8b8',
  gardenGreen: '#3e7a35',
  ivyDeep: '#2d5a27',
  caution: '#8a4a3a',
};

const CHANNEL_COLOR = {
  'Organic Search': COLORS.search,
  'Direct': COLORS.direct,
  'Organic Social': COLORS.social,
  'Referral': COLORS.referral,
  'Email': COLORS.email,
};

// ── Chart.js global restyle — no library defaults left visible ──────────
Chart.defaults.font.family = "Georgia, 'Times New Roman', serif";
Chart.defaults.font.size = 13;
Chart.defaults.color = COLORS.inkSoft;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = '#ffffff';
Chart.defaults.plugins.tooltip.titleColor = COLORS.ivyDeep;
Chart.defaults.plugins.tooltip.bodyColor = COLORS.ink;
Chart.defaults.plugins.tooltip.borderColor = COLORS.stoneLight;
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 6;
Chart.defaults.plugins.tooltip.displayColors = false;
Chart.defaults.plugins.tooltip.titleFont = { family: "Georgia, 'Times New Roman', serif", weight: 'bold' };
Chart.defaults.elements.point.radius = 0;
Chart.defaults.elements.point.hoverRadius = 4;
Chart.defaults.elements.line.tension = 0.3;
Chart.defaults.elements.line.borderWidth = 2;
Chart.defaults.scale.grid.color = 'rgba(122,122,110,0.12)';
Chart.defaults.scale.border.display = false;

let activeCharts = [];
function destroyCharts() {
  activeCharts.forEach((c) => c.destroy());
  activeCharts = [];
}
function makeChart(canvasId, config) {
  const el = document.getElementById(canvasId);
  if (!el) return null;
  const chart = new Chart(el, config);
  activeCharts.push(chart);
  return chart;
}

// ── Date helpers ──────────────────────────────────────────────────────
function toISODate(d) {
  return d.toISOString().slice(0, 10);
}
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}
function currentRange(days) {
  return { start: toISODate(daysAgo(days - 1)), end: toISODate(new Date()) };
}
function previousRange(days) {
  return { start: toISODate(daysAgo(days * 2 - 1)), end: toISODate(daysAgo(days)) };
}
const WEEKDAY_NAMES = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function fmtInt(n) {
  return Math.round(n).toLocaleString('de-DE');
}
function fmtPct(n, digits = 1) {
  return `${n.toFixed(digits)}%`.replace('.', ',');
}
function fmtDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m > 0 ? `${m} Min ${s} s` : `${s} s`;
}
function sessionWeighted(rows, valueKey) {
  const totalSessions = rows.reduce((sum, r) => sum + r.sessions, 0);
  if (totalSessions === 0) return 0;
  const weighted = rows.reduce((sum, r) => sum + r[valueKey] * r.sessions, 0);
  return weighted / totalSessions;
}

// ── Supabase queries ──────────────────────────────────────────────────
async function fetchEngagement({ start, end, siteWide }) {
  let q = supabase
    .from('ga4_engagement_daily')
    .select('snapshot_date, channel, sessions, engaged_sessions, total_users, new_users, bounce_rate, avg_session_duration')
    .gte('snapshot_date', start)
    .lte('snapshot_date', end)
    .order('snapshot_date', { ascending: true });
  q = siteWide ? q.eq('channel', '') : q.neq('channel', '');
  const { data, error } = await q;
  if (error) throw error;
  return data;
}

async function fetchTopPages({ start, end }) {
  const { data, error } = await supabase
    .from('ga4_top_pages_daily')
    .select('snapshot_date, page_path, views, users')
    .gte('snapshot_date', start)
    .lte('snapshot_date', end);
  if (error) throw error;
  return data;
}

async function fetchEvents({ start, end }) {
  const { data, error } = await supabase
    .from('ga4_events_daily')
    .select('snapshot_date, event_name, event_count')
    .gte('snapshot_date', start)
    .lte('snapshot_date', end);
  if (error) throw error;
  return data;
}

// ── Generic loading/error/empty wrapper ─────────────────────────────
// `container` is always the #room-body element itself; the room header
// (title/eyebrow/sub) lives outside it and is never touched here.
async function renderRoom(container, { skeleton, load, renderContent, isEmpty, emptyMessage }) {
  container.innerHTML = skeleton;
  destroyCharts();
  try {
    const data = await load();
    if (isEmpty && isEmpty(data)) {
      container.innerHTML = `<p class="room-empty">${emptyMessage || 'Für diesen Zeitraum liegen keine Daten vor.'}</p>`;
      return;
    }
    container.innerHTML = renderContent.html(data);
    renderContent.mount && renderContent.mount(data);
  } catch (err) {
    console.error(err);
    container.innerHTML = `
      <div class="room-error">
        Daten konnten nicht geladen werden. Bitte prüfen Sie Ihre Verbindung.
        <div><button type="button" data-retry>Erneut versuchen</button></div>
      </div>`;
    container.querySelector('[data-retry]').addEventListener('click', () => {
      renderRoom(container, { skeleton, load, renderContent, isEmpty, emptyMessage });
    });
  }
}

function skeletonTiles(n, chartHeightClass = '') {
  const tile = `
    <div class="room-tile">
      <div class="skeleton line" style="width:40%"></div>
      <div class="skeleton chart ${chartHeightClass}"></div>
    </div>`;
  return `<div class="room-grid">${tile.repeat(n)}</div>`;
}

// ── Room: Reception (traffic channels) ──────────────────────────────
async function loadReception(days, container) {
  const { start, end } = currentRange(days);
  const prev = previousRange(days);
  await renderRoom(container, {
    skeleton: skeletonTiles(1),
    load: async () => {
      const [rows, prevRows] = await Promise.all([
        fetchEngagement({ start, end, siteWide: false }),
        fetchEngagement({ start: prev.start, end: prev.end, siteWide: false }),
      ]);
      return { rows, prevRows };
    },
    isEmpty: ({ rows }) => rows.length === 0,
    renderContent: {
      html: ({ rows, prevRows }) => {
        const byChannel = {};
        rows.forEach((r) => {
          byChannel[r.channel] = byChannel[r.channel] || { sessions: 0, engaged: 0 };
          byChannel[r.channel].sessions += r.sessions;
          byChannel[r.channel].engaged += r.engaged_sessions;
        });
        const prevByChannel = {};
        prevRows.forEach((r) => {
          prevByChannel[r.channel] = (prevByChannel[r.channel] || 0) + r.sessions;
        });
        const channels = Object.keys(byChannel).sort((a, b) => byChannel[b].sessions - byChannel[a].sessions);

        let fastestGrowing = null;
        let bestGrowth = -Infinity;
        channels.forEach((c) => {
          const prevS = prevByChannel[c] || 0;
          if (prevS < 5) return; // ignore noise from near-zero baselines
          const growth = ((byChannel[c].sessions - prevS) / prevS) * 100;
          if (growth > bestGrowth) {
            bestGrowth = growth;
            fastestGrowing = c;
          }
        });

        return `
          <div class="room-grid">
            <div class="room-tile">
              <h3>Sitzungen nach Kanal</h3>
              <div class="chart-box"><canvas id="chart-reception-channels"></canvas></div>
              <div class="tile-insight">
                ${fastestGrowing
                  ? `<strong>${fastestGrowing}</strong> wächst im Vergleich zum vorherigen Zeitraum am schnellsten (${bestGrowth >= 0 ? '+' : ''}${fmtPct(bestGrowth)}).`
                  : 'Noch nicht genug Daten für einen Wachstumsvergleich.'}
              </div>
            </div>
            <div class="room-tile">
              <h3>Engagement-Rate je Kanal</h3>
              <ul class="leaderboard">
                ${channels.map((c) => {
                  const rate = byChannel[c].sessions ? (byChannel[c].engaged / byChannel[c].sessions) * 100 : 0;
                  return `<li><span class="path">${c}</span><span class="views">${fmtPct(rate)}</span></li>`;
                }).join('')}
              </ul>
            </div>
          </div>
        `;
      },
      mount: ({ rows }) => {
        const byChannel = {};
        rows.forEach((r) => {
          byChannel[r.channel] = (byChannel[r.channel] || 0) + r.sessions;
        });
        const channels = Object.keys(byChannel).sort((a, b) => byChannel[b] - byChannel[a]);
        makeChart('chart-reception-channels', {
          type: 'bar',
          data: {
            labels: channels,
            datasets: [{
              data: channels.map((c) => byChannel[c]),
              backgroundColor: channels.map((c) => CHANNEL_COLOR[c] || COLORS.direct),
              borderRadius: 4,
              maxBarThickness: 28,
            }],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { ticks: { callback: (v) => v.toLocaleString('de-DE') } },
              y: { grid: { display: false } },
            },
            plugins: {
              tooltip: { callbacks: { label: (ctx) => `${fmtInt(ctx.parsed.x)} Sitzungen` } },
            },
          },
        });
      },
    },
  });
}

// ── Room: Lobby (overall traffic & session duration) ────────────────
async function loadLobby(days, container) {
  const { start, end } = currentRange(days);
  const prev = previousRange(days);
  await renderRoom(container, {
    skeleton: skeletonTiles(1) + `<div class="room-grid single"><div class="room-tile"><div class="skeleton chart short"></div></div></div>`,
    load: async () => {
      const [rows, prevRows] = await Promise.all([
        fetchEngagement({ start, end, siteWide: true }),
        fetchEngagement({ start: prev.start, end: prev.end, siteWide: true }),
      ]);
      return { rows, prevRows };
    },
    isEmpty: ({ rows }) => rows.length === 0,
    renderContent: {
      html: ({ rows, prevRows }) => {
        const totalSessions = rows.reduce((s, r) => s + r.sessions, 0);
        const totalUsers = rows.reduce((s, r) => s + r.total_users, 0);
        const newUsers = rows.reduce((s, r) => s + r.new_users, 0);
        const avgDuration = sessionWeighted(rows, 'avg_session_duration');
        const prevSessions = prevRows.reduce((s, r) => s + r.sessions, 0);
        const growth = prevSessions > 0 ? ((totalSessions - prevSessions) / prevSessions) * 100 : null;

        const byWeekday = Array(7).fill(0).map(() => ({ sum: 0, count: 0 }));
        rows.forEach((r) => {
          const dow = new Date(r.snapshot_date + 'T00:00:00Z').getUTCDay();
          byWeekday[dow].sum += r.sessions;
          byWeekday[dow].count += 1;
        });

        return `
          <div class="room-grid">
            <div class="room-tile">
              <h3>Besuche im Zeitverlauf</h3>
              <div class="stat-row">
                <div class="stat"><span class="stat-label">Sitzungen</span><span class="stat-value">${fmtInt(totalSessions)}</span></div>
                <div class="stat"><span class="stat-label">Besucher</span><span class="stat-value">${fmtInt(totalUsers)} <small>(${fmtInt(newUsers)} neu)</small></span></div>
                <div class="stat"><span class="stat-label">Ø Sitzungsdauer</span><span class="stat-value">${fmtDuration(avgDuration)}</span></div>
              </div>
              <div class="chart-box"><canvas id="chart-lobby-traffic"></canvas></div>
              <div class="tile-insight">
                ${growth === null
                  ? 'Noch kein Vergleichszeitraum verfügbar.'
                  : `Sitzungen ${growth >= 0 ? 'gestiegen' : 'gesunken'} um <strong>${growth >= 0 ? '+' : ''}${fmtPct(growth)}</strong> gegenüber dem vorherigen Zeitraum.`}
              </div>
            </div>
            <div class="room-tile">
              <h3>Wochenrhythmus</h3>
              <div class="chart-box short"><canvas id="chart-lobby-weekday"></canvas></div>
            </div>
          </div>
        `;
      },
      mount: ({ rows }) => {
        makeChart('chart-lobby-traffic', {
          type: 'line',
          data: {
            labels: rows.map((r) => r.snapshot_date),
            datasets: [{
              data: rows.map((r) => r.sessions),
              borderColor: COLORS.gardenGreen,
              backgroundColor: 'rgba(62,122,53,0.08)',
              fill: true,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { ticks: { maxTicksLimit: 8 } },
              y: { beginAtZero: true },
            },
            plugins: { tooltip: { callbacks: { label: (ctx) => `${fmtInt(ctx.parsed.y)} Sitzungen` } } },
          },
        });

        const byWeekday = Array(7).fill(0).map(() => ({ sum: 0, count: 0 }));
        rows.forEach((r) => {
          const dow = new Date(r.snapshot_date + 'T00:00:00Z').getUTCDay();
          byWeekday[dow].sum += r.sessions;
          byWeekday[dow].count += 1;
        });
        const order = [1, 2, 3, 4, 5, 6, 0]; // Mo..So
        makeChart('chart-lobby-weekday', {
          type: 'bar',
          data: {
            labels: order.map((d) => WEEKDAY_NAMES[d]),
            datasets: [{
              data: order.map((d) => (byWeekday[d].count ? byWeekday[d].sum / byWeekday[d].count : 0)),
              backgroundColor: order.map((d) => (d === 0 || d === 6) ? COLORS.stoneLight : COLORS.gardenGreen),
              borderRadius: 4,
              maxBarThickness: 32,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, grid: { display: false } }, x: { grid: { display: false } } },
            plugins: { tooltip: { callbacks: { label: (ctx) => `Ø ${fmtInt(ctx.parsed.y)} Sitzungen` } } },
          },
        });
      },
    },
  });
}

// ── Room: Records (page performance) ─────────────────────────────────
async function loadRecords(days, container) {
  const { start, end } = currentRange(days);
  await renderRoom(container, {
    skeleton: skeletonTiles(2),
    load: () => fetchTopPages({ start, end }),
    isEmpty: (rows) => rows.length === 0,
    renderContent: {
      html: (rows) => {
        const byPage = {};
        rows.forEach((r) => {
          byPage[r.page_path] = (byPage[r.page_path] || 0) + r.views;
        });
        const pages = Object.keys(byPage).sort((a, b) => byPage[b] - byPage[a]);
        const totalViews = pages.reduce((s, p) => s + byPage[p], 0);
        const blogViews = pages.filter((p) => p.startsWith('/blog')).reduce((s, p) => s + byPage[p], 0);
        const blogShare = totalViews ? (blogViews / totalViews) * 100 : 0;

        return `
          <div class="room-grid">
            <div class="room-tile">
              <h3>Meistgesehene Seiten</h3>
              <ul class="leaderboard">
                ${pages.map((p) => `<li><span class="path">${p}</span><span class="views">${fmtInt(byPage[p])}</span></li>`).join('')}
              </ul>
            </div>
            <div class="room-tile">
              <h3>Blog vs. übrige Seiten</h3>
              <div class="chart-box short"><canvas id="chart-records-blog"></canvas></div>
              <div class="tile-insight">
                Der Blog macht <strong>${fmtPct(blogShare)}</strong> aller Seitenaufrufe im gewählten Zeitraum aus.
              </div>
            </div>
          </div>
        `;
      },
      mount: (rows) => {
        const byPage = {};
        rows.forEach((r) => { byPage[r.page_path] = (byPage[r.page_path] || 0) + r.views; });
        const totalViews = Object.values(byPage).reduce((a, b) => a + b, 0);
        const blogViews = Object.entries(byPage).filter(([p]) => p.startsWith('/blog')).reduce((s, [, v]) => s + v, 0);
        makeChart('chart-records-blog', {
          type: 'bar',
          data: {
            labels: ['Blog', 'Übrige Seiten'],
            datasets: [{
              data: [blogViews, totalViews - blogViews],
              backgroundColor: [COLORS.gardenGreen, COLORS.stoneLight],
              borderRadius: 4,
              maxBarThickness: 40,
            }],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: { x: { beginAtZero: true }, y: { grid: { display: false } } },
            plugins: { tooltip: { callbacks: { label: (ctx) => `${fmtInt(ctx.parsed.x)} Aufrufe` } } },
          },
        });
      },
    },
  });
}

// ── Room: Exits (bounce & funnel drop-off) ───────────────────────────
const FUNNEL_STEPS = ['page_view', 'scroll', 'click', 'form_submit', 'sign_up'];
const FUNNEL_LABELS = { page_view: 'Seitenaufruf', scroll: 'Gescrollt', click: 'Klick', form_submit: 'Formular gesendet', sign_up: 'Anmeldung' };

async function loadExits(days, container) {
  const { start, end } = currentRange(days);
  const prev = previousRange(days);
  await renderRoom(container, {
    skeleton: skeletonTiles(1) + `<div class="room-grid single"><div class="room-tile"><div class="skeleton line" style="width:200px"></div><div class="skeleton line"></div><div class="skeleton line"></div></div></div>`,
    load: async () => {
      const [bounceRows, prevBounceRows, eventRows] = await Promise.all([
        fetchEngagement({ start, end, siteWide: true }),
        fetchEngagement({ start: prev.start, end: prev.end, siteWide: true }),
        fetchEvents({ start, end }),
      ]);
      return { bounceRows, prevBounceRows, eventRows };
    },
    isEmpty: ({ bounceRows }) => bounceRows.length === 0,
    renderContent: {
      html: ({ bounceRows, prevBounceRows, eventRows }) => {
        const avgBounce = sessionWeighted(bounceRows, 'bounce_rate');
        const prevAvgBounce = sessionWeighted(prevBounceRows, 'bounce_rate');
        const delta = avgBounce - prevAvgBounce;

        const eventTotals = {};
        eventRows.forEach((r) => { eventTotals[r.event_name] = (eventTotals[r.event_name] || 0) + r.event_count; });
        const baseline = eventTotals[FUNNEL_STEPS[0]] || 0;

        return `
          <div class="room-grid single">
            <div class="room-tile">
              <h3>Absprungrate im Zeitverlauf</h3>
              <div class="stat-row">
                <div class="stat"><span class="stat-label">Ø Absprungrate</span><span class="stat-value">${fmtPct(avgBounce)}</span></div>
              </div>
              <div class="chart-box"><canvas id="chart-exits-bounce"></canvas></div>
              <div class="tile-insight">
                ${prevBounceRows.length === 0
                  ? 'Noch kein Vergleichszeitraum verfügbar.'
                  : `${Math.abs(delta) < 0.1 ? 'Nahezu unverändert' : (delta > 0 ? `+${fmtPct(delta)} höher` : `${fmtPct(delta)} niedriger`)} als im vorherigen Zeitraum.`}
              </div>
            </div>
          </div>
          <div class="room-grid single">
            <div class="room-tile">
              <h3>Absprungpfad (Conversion-Funnel)</h3>
              ${FUNNEL_STEPS.map((step) => {
                const count = eventTotals[step] || 0;
                const pct = baseline ? (count / baseline) * 100 : 0;
                return `
                  <div class="funnel-step">
                    <span>${FUNNEL_LABELS[step]}</span>
                    <span class="funnel-bar-track"><span class="funnel-bar-fill" style="width:${Math.min(pct, 100)}%"></span></span>
                    <span class="funnel-pct">${fmtPct(pct, 0)}</span>
                  </div>`;
              }).join('')}
              <div class="tile-insight">
                Diese Kennzahlen — Absprungrate und der Rückgang entlang des Funnels — sind die besten verfügbaren
                Signale dafür, wo Besucher abspringen. Eine echte Exit-Rate pro Seite liefert dieser Übungsdatensatz
                noch nicht; sobald ein echter Google-Tag angebunden ist, lässt sich das ergänzen.
              </div>
            </div>
          </div>
        `;
      },
      mount: ({ bounceRows }) => {
        makeChart('chart-exits-bounce', {
          type: 'line',
          data: {
            labels: bounceRows.map((r) => r.snapshot_date),
            datasets: [{
              data: bounceRows.map((r) => r.bounce_rate),
              borderColor: COLORS.caution,
              backgroundColor: 'rgba(138,74,58,0.08)',
              fill: true,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { ticks: { maxTicksLimit: 8 } },
              y: { beginAtZero: true, ticks: { callback: (v) => `${v}%` } },
            },
            plugins: { tooltip: { callbacks: { label: (ctx) => fmtPct(ctx.parsed.y) } } },
          },
        });
      },
    },
  });
}

// ── Room registry, headers & subtitles ───────────────────────────────
const ROOMS = {
  reception: {
    eyebrow: 'Woher der Verkehr kommt',
    title: 'Empfang',
    sub: 'Welche Kanäle bringen Besucherinnen und Besucher auf die Seite, und wie stark sind sie eingebunden.',
    load: loadReception,
  },
  lobby: {
    eyebrow: 'Der Puls der Seite',
    title: 'Lobby',
    sub: 'Besuche, Besucher und Sitzungsdauer auf einen Blick — die Kennzahlen, die jeden Morgen zählen.',
    load: loadLobby,
  },
  records: {
    eyebrow: 'Was gelesen wird',
    title: 'Aufzeichnungen',
    sub: 'Welche Seiten die Aufmerksamkeit bekommen, und wie stark der Blog dazu beiträgt.',
    load: loadRecords,
  },
  exits: {
    eyebrow: 'Wo Besucher gehen',
    title: 'Ausgänge',
    sub: 'Absprungrate und der Weg durch den Conversion-Funnel — die beste verfügbare Spur zum Abschied.',
    load: loadExits,
  },
};
const DEFAULT_ROOM = 'lobby';

const view = document.getElementById('room-view');
const rangeSelect = document.getElementById('range-select');
const navLinks = document.querySelectorAll('.room-nav a');

function currentDays() {
  return parseInt(rangeSelect.value, 10);
}

function renderCurrentRoom() {
  const id = (location.hash || `#${DEFAULT_ROOM}`).slice(1);
  const room = ROOMS[id] ? id : DEFAULT_ROOM;
  const cfg = ROOMS[room];

  navLinks.forEach((a) => {
    if (a.dataset.room === room) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  view.innerHTML = `
    <div class="room-header">
      <span class="room-eyebrow">${cfg.eyebrow}</span>
      <h1 class="room-title">${cfg.title}</h1>
      <p class="room-sub">${cfg.sub}</p>
    </div>
    <div class="room-body" id="room-body">${skeletonTiles(1)}</div>
  `;
  cfg.load(currentDays(), document.getElementById('room-body'));
}

window.addEventListener('hashchange', renderCurrentRoom);
rangeSelect.addEventListener('change', renderCurrentRoom);
renderCurrentRoom();
