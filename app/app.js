// Arunika — the router and the wiring. Hash routes, chart drawing, and every
// control on the site: toggles, search, sorting, and the province detail panel.

import { POPULATION, ECONOMY, PROVINCES, LABOUR, HEALTH_EDU } from './data.js';
import { drawBars, drawLine, drawRankBars, drawSplitBar } from './charts.js';
import { viewOverview, viewPopulation, viewEconomy, viewProvinces, viewHealth, viewLabour, viewSources } from './views.js';

const ROUTES = {
  '': viewOverview,
  'population': viewPopulation,
  'economy': viewEconomy,
  'provinces': viewProvinces,
  'health': viewHealth,
  'labour': viewLabour,
  'sources': viewSources,
};

const NAV = [
  ['', 'Overview'],
  ['population', 'Population'],
  ['economy', 'Economy'],
  ['provinces', 'Provinces'],
  ['health', 'Health & education'],
  ['labour', 'Labour'],
  ['sources', 'Sources'],
];

// Toggle state kept per page so a control re-draws only its own chart.
const state = {
  popRange: 'all',
  popType: 'bars',
  infType: 'line',
  provSort: 'pop-desc',
  provQuery: '',
  provSelected: 'West Java',
};

const $ = (id) => document.getElementById(id);
const fmt1 = (v) => (Math.round(v * 10) / 10).toString();
const fmt2 = (v) => v.toFixed(2);
const fmtPct = (v) => v.toFixed(2) + '%';

function popTrendPoints() {
  const all = POPULATION.trend.map((p) => ({ label: String(p.year), value: p.value }));
  return state.popRange === 'recent' ? all.filter((p) => p.label >= '2020') : all;
}

function drawChart(id, draw) {
  const canvas = $(id);
  if (canvas) draw(canvas);
}

function drawAllCharts(route) {
  if (route === '' || route === 'population') {
    drawChart('chart-pop-trend', (c) => {
      const pts = popTrendPoints();
      if (state.popType === 'line') drawLine(c, pts, fmt1); else drawBars(c, pts, fmt1);
    });
  }
  if (route === '') {
    drawChart('chart-inflation', (c) => drawLine(c, ECONOMY.inflation.map((p) => ({ label: String(p.year), value: p.value })), fmt2));
    drawChart('chart-islands', (c) => drawSplitBar(c, [
      { label: 'Java', value: POPULATION.javaSharePct, color: '#c2410f' },
      { label: 'Sumatra', value: POPULATION.sumatraSharePct, color: '#0f766e' },
      { label: 'Rest', value: Math.round((100 - POPULATION.javaSharePct - POPULATION.sumatraSharePct) * 10) / 10, color: '#e8b04b' },
    ]));
  }
  if (route === 'population') {
    drawChart('chart-age', (c) => drawRankBars(c, POPULATION.age.map((a) => ({ label: a.label, value: a.value })), (v) => v.toFixed(1) + '%'));
    drawChart('chart-urban', (c) => drawSplitBar(c, [
      { label: 'Urban', value: POPULATION.urbanPct, color: '#c2410f' },
      { label: 'Rural', value: POPULATION.ruralPct, color: '#0f766e' },
    ]));
  }
  if (route === 'economy') {
    drawChart('chart-inflation', (c) => {
      const pts = ECONOMY.inflation.map((p) => ({ label: String(p.year), value: p.value }));
      if (state.infType === 'line') drawLine(c, pts, fmt2); else drawBars(c, pts, fmt2);
    });
    drawChart('chart-gdp', (c) => drawBars(c, [
      { label: '2020', value: ECONOMY.gdp2020TrillionUsd },
      { label: '2024', value: ECONOMY.gdpTrillionUsd },
    ], (v) => 'US$' + v.toFixed(2) + 'T'));
    drawChart('chart-poverty', (c) => drawBars(c, [
      { label: 'Mar 2025', value: ECONOMY.povertyMar2025Pct },
      { label: 'Sep 2025', value: ECONOMY.povertySep2025Pct },
    ], fmtPct));
  }
  if (route === 'provinces') {
    drawChart('chart-provinces', (c) => drawRankBars(c,
      [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 10)
        .map((p) => ({ label: p.name, value: p.population })), fmt1));
    renderProvinceTable();
    renderProvinceDetail();
  }
  if (route === 'health') {
    drawChart('chart-school', (c) => drawRankBars(c, [
      { label: 'Expected years', value: HEALTH_EDU.expectedSchoolingYears },
      { label: 'Mean years', value: HEALTH_EDU.meanSchoolingYears },
    ], (v) => v.toFixed(1) + ' yrs'));
  }
  if (route === 'labour') {
    drawChart('chart-tpt', (c) => drawBars(c, [
      { label: 'Feb 2025', value: LABOUR.unemploymentFeb2025Pct },
      { label: 'Aug 2025', value: LABOUR.unemploymentAug2025Pct },
    ], fmtPct));
    drawChart('chart-worktype', (c) => drawRankBars(c, [
      { label: 'Full-time', value: LABOUR.fullTimePct },
      { label: 'Part-time', value: LABOUR.partTimePct },
      { label: 'Underemployed', value: LABOUR.underemployedPct },
    ], fmtPct));
  }
}

// --- Provinces: search, sort, detail ----------------------------------------
function filteredProvinces() {
  const q = state.provQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) =>
    !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.region.toLowerCase().includes(q));
  if (state.provSort === 'pop-desc') rows = [...rows].sort((a, b) => b.population - a.population);
  if (state.provSort === 'pop-asc') rows = [...rows].sort((a, b) => a.population - b.population);
  if (state.provSort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  return rows;
}

function renderProvinceTable() {
  const tbody = document.querySelector('#prov-table tbody');
  const count = $('prov-count');
  if (!tbody) return;
  const rows = filteredProvinces();
  tbody.innerHTML = rows.map((p) =>
    '<tr data-province="' + p.name + '"' + (p.name === state.provSelected ? ' class="selected"' : '') + '>' +
    '<td><strong>' + p.name + '</strong></td><td>' + p.capital + '</td><td>' + p.region + '</td>' +
    '<td class="num">' + p.population.toFixed(3) + '</td><td class="num">' + (p.density === null ? '—' : p.density.toLocaleString('en-US')) + '</td></tr>').join('') ||
    '<tr><td colspan="5">No province matches that search.</td></tr>';
  if (count) count.textContent = rows.length + ' of ' + PROVINCES.length + ' provinces shown. Tap a row for detail.';
  tbody.querySelectorAll('tr[data-province]').forEach((tr) => {
    tr.addEventListener('click', () => {
      state.provSelected = tr.dataset.province;
      renderProvinceTable();
      renderProvinceDetail();
    });
  });
}

function renderProvinceDetail() {
  const body = $('prov-detail-body');
  if (!body) return;
  const p = PROVINCES.find((x) => x.name === state.provSelected) || PROVINCES[0];
  const share = ((p.population / POPULATION.totalMillions) * 100).toFixed(1);
  body.innerHTML =
    '<p class="detail-name">' + p.name + '</p>' +
    '<dl class="facts">' +
    '<div><dt>Population</dt><dd><strong>' + p.population.toFixed(3) + ' million</strong> <span class="muted">— ' + share + '% of Indonesia (calculated from BPS figures)</span></dd></div>' +
    '<div><dt>Capital</dt><dd><strong>' + p.capital + '</strong></dd></div>' +
    '<div><dt>Island group</dt><dd><strong>' + p.region + '</strong></dd></div>' +
    '<div><dt>Density</dt><dd><strong>' + (p.density === null ? 'Not published in this table' : p.density.toLocaleString('en-US') + ' people / km²') + '</strong></dd></div>' +
    '</dl><p class="src">Source: BPS, mid-2024</p>';
}

// --- Router ------------------------------------------------------------------
function render() {
  const route = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const view = ROUTES[route] || viewOverview;
  const main = $('view');
  main.innerHTML = view();
  document.querySelectorAll('#site-nav a').forEach((a) => {
    const r = a.dataset.route || '';
    a.classList.toggle('active', r === route);
    a.setAttribute('aria-current', r === route ? 'page' : 'false');
  });
  drawAllCharts(route);
  window.scrollTo(0, 0);
  window.__shotReady = false;
  requestAnimationFrame(() => {
    setTimeout(() => { window.__shotReady = true; }, 60);
  });
}

function wireControls() {
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle]');
    if (t) {
      const group = t.dataset.toggle;
      document.querySelectorAll('[data-toggle="' + group + '"]').forEach((b) => {
        b.classList.toggle('on', b === t);
        b.setAttribute('aria-pressed', b === t ? 'true' : 'false');
      });
      if (group === 'pop-range') state.popRange = t.dataset.value;
      if (group === 'pop-type') state.popType = t.dataset.value;
      if (group === 'inf-type') state.infType = t.dataset.value;
      drawAllCharts((location.hash || '#/').replace(/^#\/?/, '').split('?')[0]);
      return;
    }
    const s = e.target.closest('[data-sort]');
    if (s) {
      document.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('on', b === s));
      state.provSort = s.dataset.sort;
      renderProvinceTable();
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'prov-search') {
      state.provQuery = e.target.value;
      renderProvinceTable();
    }
  });
  window.addEventListener('hashchange', render);
  window.addEventListener('resize', () => {
    clearTimeout(window.__resizeTimer);
    window.__resizeTimer = setTimeout(() => drawAllCharts((location.hash || '#/').replace(/^#\/?/, '').split('?')[0]), 150);
  });
}

function buildNav() {
  $('site-nav').innerHTML = NAV.map(([r, label]) =>
    '<a href="#/' + r + '" data-route="' + r + '">' + label + '</a>').join('');
}

buildNav();
wireControls();
render();
