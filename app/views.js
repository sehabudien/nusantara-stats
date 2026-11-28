// Arunika — the pages. Each view returns HTML; app.js mounts it and draws the
// canvases. Every figure carries its source and year right where it is shown.

import { META, SOURCES, POPULATION, ECONOMY, PROVINCES, PROVINCES_SOURCE, SMALLEST_PROVINCE, SMALLEST_SOURCE, LABOUR, HEALTH_EDU } from './data.js';

export function sourceTag(text) {
  return '<p class="src">Source: ' + text + '</p>';
}

export function kpi(label, value, note, source) {
  return '<article class="kpi"><p class="kpi-label">' + label + '</p>' +
    '<p class="kpi-value">' + value + '</p>' +
    '<p class="kpi-note">' + note + '</p>' + sourceTag(source) + '</article>';
}

function pageHead(eyebrow, title, intro) {
  return '<header class="page-head"><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1><p class="lede">' + intro + '</p></header>';
}

function chartCard(title, canvasId, height, source, controls) {
  return '<section class="card chart-card"><div class="card-top"><h2>' + title + '</h2>' +
    (controls || '') + '</div>' +
    '<div class="chart-box"><canvas id="' + canvasId + '" data-height="' + height + '"></canvas></div>' +
    sourceTag(source) + '</section>';
}

function toggleGroup(name, options, current) {
  return '<div class="toggles" role="group" aria-label="' + name + '">' +
    options.map((o) => '<button type="button" data-toggle="' + name + '" data-value="' + o.value + '"' +
      (o.value === current ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + o.label + '</button>').join('') + '</div>';
}

// --- Overview ----------------------------------------------------------------
export function viewOverview() {
  return pageHead('Arunika · ' + META.country, 'Indonesia in figures', 'The country at a glance: how many people, how the economy is doing, and how life is changing — every number with the office that published it and the year it covers.') +
  '<section class="kpi-grid">' +
    kpi('Population', POPULATION.totalLabel, '4th most populous country in the world', POPULATION.totalSource) +
    kpi('Economy (GDP)', ECONOMY.gdpLabel, 'World’s 16th largest economy', ECONOMY.gdpSource) +
    kpi('GDP per person', ECONOMY.gdpPerCapitaLabel, 'US$16,515 adjusted for prices (PPP)', ECONOMY.gdpPerCapitaSource) +
    kpi('Inflation', ECONOMY.inflation[4].value.toFixed(2) + '%', 'Annual average CPI, down from 2.18% in 2024', ECONOMY.inflationSource) +
    kpi('Unemployment', LABOUR.unemploymentAug2025Pct.toFixed(2) + '%', '7.46 million people, August 2025', LABOUR.source) +
    kpi('Human Development Index', HEALTH_EDU.hdi2025.toFixed(2), 'High category, up from 75.02 in 2024', HEALTH_EDU.hdiSource) +
  '</section>' +
  '<div class="two-col">' +
    chartCard('Population, 1961–2025', 'chart-pop-trend', 260, POPULATION.trendSource,
      toggleGroup('pop-range', [{ value: 'all', label: '1961–2025' }, { value: 'recent', label: 'Since 2020' }], 'all') +
      toggleGroup('pop-type', [{ value: 'bars', label: 'Bars' }, { value: 'line', label: 'Line' }], 'bars')) +
    chartCard('Inflation, 2021–2025', 'chart-inflation', 260, ECONOMY.inflationSource,
      toggleGroup('inf-type', [{ value: 'bars', label: 'Bars' }, { value: 'line', label: 'Line' }], 'line')) +
  '</div>' +
  '<section class="card"><h2>Where people live</h2>' +
    '<div class="chart-box"><canvas id="chart-islands" data-height="110"></canvas></div>' +
    '<p class="fine">Java holds 55.8% of the population and Sumatra 21.9%. The other islands share the rest.</p>' +
    sourceTag(POPULATION.islandShareSource) + '</section>' +
  '<section class="card"><h2>Latest releases</h2><ul class="releases">' +
    '<li><strong>September 2025</strong> — Poverty falls to 8.25% (23.36 million people). <span class="muted">BPS</span></li>' +
    '<li><strong>August 2025</strong> — Open unemployment 4.85%; youth unemployment 16.9%. <span class="muted">BPS, Sakernas</span></li>' +
    '<li><strong>2025</strong> — Human Development Index rises to 75.90; life expectancy 74.47 years. <span class="muted">BPS</span></li>' +
    '<li><strong>2025</strong> — Population reaches 284.44 million in the mid-year projection. <span class="muted">BPS</span></li>' +
    '<li><strong>2024</strong> — GDP US$1.40 trillion; GDP per person US$4,925. <span class="muted">World Bank</span></li>' +
  '</ul></section>' +
  '<nav class="section-cards" aria-label="Sections">' +
    '<a href="#/population"><strong>Population</strong><span>284.44 million people, age structure, and where they live.</span></a>' +
    '<a href="#/economy"><strong>Economy</strong><span>GDP, prices, poverty, and how income is shared.</span></a>' +
    '<a href="#/provinces"><strong>Provinces</strong><span>All 38 provinces — search, sort, and compare them.</span></a>' +
    '<a href="#/health"><strong>Health &amp; education</strong><span>How long people live and how long they study.</span></a>' +
    '<a href="#/labour"><strong>Labour</strong><span>Who works, who looks for work, and what they earn.</span></a>' +
  '</nav>';
}

// --- Population ---------------------------------------------------------------
export function viewPopulation() {
  return pageHead('Population', '284.44 million people', 'Indonesia is the world’s fourth most populous country. Growth has slowed to 1.08% a year, and the working-age share is at its peak — the demographic dividend the 2025 survey (SUPAS) describes.') +
  '<section class="kpi-grid">' +
    kpi('Population', POPULATION.totalLabel, 'Mid-year projection', POPULATION.totalSource) +
    kpi('Annual growth', POPULATION.growthPct.toFixed(2) + '%', 'Slowing year by year', POPULATION.growthSource) +
    kpi('Provinces', String(POPULATION.provinces), 'Nine with special autonomy status', POPULATION.provincesSource) +
    kpi('Islands', POPULATION.islands, 'The world’s largest archipelago', POPULATION.islandsSource) +
  '</section>' +
  chartCard('Population, 1961–2025 (millions)', 'chart-pop-trend', 280, POPULATION.trendSource,
    toggleGroup('pop-range', [{ value: 'all', label: '1961–2025' }, { value: 'recent', label: 'Since 2020' }], 'all') +
    toggleGroup('pop-type', [{ value: 'bars', label: 'Bars' }, { value: 'line', label: 'Line' }], 'bars')) +
  '<div class="two-col">' +
    chartCard('Age structure (% of population)', 'chart-age', 240, POPULATION.ageSource) +
    '<section class="card"><h2>Urban and rural</h2>' +
      '<div class="chart-box"><canvas id="chart-urban" data-height="110"></canvas></div>' +
      '<p class="fine">59.2% of Indonesians live in towns and cities; 40.8% in rural areas.</p>' +
      sourceTag(POPULATION.urbanSource) +
      '<h3 class="sub">Island shares</h3><p class="fine">Java <strong>55.8%</strong> · Sumatra <strong>21.9%</strong> of all residents.</p>' +
      sourceTag(POPULATION.islandShareSource) + '</section>' +
  '</div>' +
  '<section class="card"><h2>What the numbers mean</h2><ul class="notes">' +
    '<li><strong>Working-age peak:</strong> 68.3% of the population is aged 15–64 — the largest working-age share in the country’s history.</li>' +
    '<li><strong>Ageing begins:</strong> 7.8% are 65 or older, and the 2025 survey counts 11.97% aged 60 or older.</li>' +
    '<li><strong>Java dominates:</strong> more than half the country lives on one island, Java, which is roughly the size of New York State.</li>' +
  '</ul>' + sourceTag('BPS SUPAS 2025; UN World Population Prospects 2026; Dukcapil 2025') + '</section>';
}

// --- Economy ------------------------------------------------------------------
export function viewEconomy() {
  return pageHead('Economy', 'A US$1.40 trillion economy', 'The world’s 16th largest economy grew 5.03% in 2024. Prices are cooling — inflation averaged 1.91% in 2025 — and poverty keeps falling, though the rural rate is still nearly double the urban one.') +
  '<section class="kpi-grid">' +
    kpi('GDP', ECONOMY.gdpLabel, '16th in the world', ECONOMY.gdpSource) +
    kpi('GDP per person', ECONOMY.gdpPerCapitaLabel, 'US$16,515 at PPP', ECONOMY.gdpPerCapitaSource) +
    kpi('Growth', '+' + ECONOMY.growthPct.toFixed(2) + '%', 'Real GDP growth', ECONOMY.growthSource) +
    kpi('Poverty', ECONOMY.povertySep2025Pct.toFixed(2) + '%', '23.36 million people, September 2025', ECONOMY.povertySource) +
  '</section>' +
  '<div class="two-col">' +
    chartCard('Inflation, 2021–2025 (%)', 'chart-inflation', 260, ECONOMY.inflationSource,
      toggleGroup('inf-type', [{ value: 'bars', label: 'Bars' }, { value: 'line', label: 'Line' }], 'line')) +
    chartCard('GDP: 2020 vs 2024 (US$ trillion)', 'chart-gdp', 260, ECONOMY.gdpSource + '; 2020: ' + ECONOMY.gdp2020Source) +
  '</div>' +
  '<div class="two-col">' +
    '<section class="card"><h2>Poverty: the latest two readings</h2>' +
      '<div class="chart-box"><canvas id="chart-poverty" data-height="220"></canvas></div>' +
      '<p class="fine">Poverty line: Rp609,160 per person per month (March 2025). Rural poverty 11.03% vs urban 6.73%.</p>' +
      sourceTag(ECONOMY.povertySource + '; split: ' + ECONOMY.povertySplitSource) + '</section>' +
    '<section class="card"><h2>How income is shared</h2>' +
      '<dl class="facts">' +
      '<div><dt>Gini index</dt><dd><strong>34.4</strong> <span class="muted">(0 = perfectly equal)</span></dd></div>' +
      '<div><dt>GNI per person</dt><dd><strong>' + ECONOMY.gniPerCapitaLabel + '</strong></dd></div>' +
      '<div><dt>GDP per person (PPP)</dt><dd><strong>' + ECONOMY.gdpPerCapitaPppLabel + '</strong></dd></div>' +
      '<div><dt>Income group</dt><dd><strong>Upper middle income</strong> <span class="muted">(World Bank)</span></dd></div>' +
      '</dl>' + sourceTag(ECONOMY.giniSource + '; ' + ECONOMY.gniPerCapitaSource) + '</section>' +
  '</div>';
}

// --- Provinces ----------------------------------------------------------------
export function viewProvinces() {
  return pageHead('Provinces', 'The provinces, ranked', 'Indonesia has 38 provinces. The table shows the 13 largest by population — together they hold about 75% of all residents (calculated from BPS figures). Search any province, sort the table, or tap a row to see that province in detail. Populations are BPS mid-2024 figures; the two rounded rows are BPS 2024 estimates.') +
  '<section class="card"><div class="card-top"><h2>Search and sort</h2></div>' +
    '<div class="controls"><label class="search">Search provinces <input id="prov-search" type="search" placeholder="Type a name, capital, or island group…" autocomplete="off"></label>' +
    '<div class="toggles" role="group" aria-label="Sort provinces">' +
      '<button type="button" data-sort="pop-desc" class="on">Largest first</button>' +
      '<button type="button" data-sort="pop-asc">Smallest first</button>' +
      '<button type="button" data-sort="name">A–Z</button>' +
    '</div></div>' +
    '<p class="fine" id="prov-count"></p>' +
    '<div class="table-wrap"><table id="prov-table"><thead><tr><th>Province</th><th>Capital</th><th>Island group</th><th class="num">Population (millions)</th><th class="num">Density / km²</th></tr></thead><tbody></tbody></table></div>' +
    sourceTag(PROVINCES_SOURCE) + '</section>' +
  '<div class="two-col">' +
    chartCard('Largest provinces (millions)', 'chart-provinces', 300, PROVINCES_SOURCE) +
    '<section class="card" id="prov-detail"><h2>Province in detail</h2><div id="prov-detail-body"></div></section>' +
  '</div>' +
  '<section class="card"><h2>The smallest province</h2><p class="fine"><strong>' + SMALLEST_PROVINCE.name + '</strong> has ' + SMALLEST_PROVINCE.population + ' million residents — about 93 times fewer than West Java. Papua’s four new provinces (created 2022) brought the total to 38.</p>' +
  sourceTag(SMALLEST_SOURCE) + '</section>';
}

// --- Health & education -------------------------------------------------------
export function viewHealth() {
  return pageHead('Health & education', 'Living longer, studying longer', 'The Human Development Index reached 75.90 in 2025 — the “high” band. Life expectancy is 74.47 years, and the average adult has studied for 9.07 years.') +
  '<section class="kpi-grid">' +
    kpi('Human Development Index', HEALTH_EDU.hdi2025.toFixed(2), 'High category', HEALTH_EDU.hdiSource) +
    kpi('Life expectancy', HEALTH_EDU.lifeExpectancyYears.toFixed(2) + ' years', 'At birth', HEALTH_EDU.lifeExpectancySource) +
    kpi('Mean years of schooling', HEALTH_EDU.meanSchoolingYears.toFixed(2) + ' years', 'Adults aged 25+', HEALTH_EDU.meanSchoolingSource) +
    kpi('Adult literacy', HEALTH_EDU.literacyPct + '%', 'Of adults', HEALTH_EDU.literacySource) +
  '</section>' +
  '<div class="two-col">' +
    '<section class="card"><h2>Schooling, step by step</h2>' +
      '<div class="chart-box"><canvas id="chart-school" data-height="240"></canvas></div>' +
      '<p class="fine">Expected years of schooling (13.3) is what a child entering school today can expect; mean years (9.07) is what adults actually completed.</p>' +
      sourceTag(HEALTH_EDU.meanSchoolingSource + '; ' + HEALTH_EDU.expectedSchoolingSource) + '</section>' +
    '<section class="card"><h2>Health, in context</h2><dl class="facts">' +
      '<div><dt>Life expectancy, 2025 (BPS)</dt><dd><strong>74.47 years</strong></dd></div>' +
      '<div><dt>Life expectancy, 2024 (World Bank)</dt><dd><strong>71.3 years</strong> <span class="muted">— different method, same direction</span></dd></div>' +
      '<div><dt>Maternal mortality, 2023</dt><dd><strong>140</strong> per 100,000 live births</dd></div>' +
      '<div><dt>HDI (UNDP), 2023</dt><dd><strong>0.728</strong> — ranked 113th of 193 countries</dd></div>' +
      '<div><dt>Internet users, 2024</dt><dd><strong>72.8%</strong> of the population</dd></div>' +
      '</dl>' + sourceTag(HEALTH_EDU.maternalMortalitySource + '; ' + HEALTH_EDU.hdiUndpSource + '; ' + HEALTH_EDU.internetUsersSource) + '</section>' +
  '</div>' +
  '<section class="card"><h2>Staying in school</h2><dl class="facts">' +
    '<div><dt>Primary completion, 2023</dt><dd><strong>98.1%</strong> of children</dd></div>' +
    '<div><dt>Tertiary enrolment, 2023</dt><dd><strong>44.9%</strong> gross</dd></div>' +
    '<div><dt>Compulsory schooling</dt><dd><strong>9 years</strong></dd></div>' +
    '</dl>' + sourceTag(HEALTH_EDU.primaryCompletionSource + '; ' + HEALTH_EDU.tertiaryEnrolmentSource) + '</section>';
}

// --- Labour -------------------------------------------------------------------
export function viewLabour() {
  return pageHead('Labour', 'Who works, who looks', 'The labour force is 154 million people. Unemployment was 4.85% in August 2025 — but 16.9% of young people aged 15–24 were out of work, and most jobs are informal.') +
  '<section class="kpi-grid">' +
    kpi('Unemployment', LABOUR.unemploymentAug2025Pct.toFixed(2) + '%', 'August 2025, up from 4.76% in February', LABOUR.source) +
    kpi('Labour force', LABOUR.labourForceMillions + ' million', '146.54 million employed', LABOUR.source) +
    kpi('Youth unemployment', LABOUR.youthPct.toFixed(1) + '%', 'Ages 15–24', LABOUR.youthSource) +
    kpi('Average wage', 'Rp3.33 million', 'Per month, employees', LABOUR.source) +
  '</section>' +
  '<div class="two-col">' +
    chartCard('Unemployment: February vs August 2025 (%)', 'chart-tpt', 240, LABOUR.source) +
    '<section class="card"><h2>How people actually work</h2>' +
      '<div class="chart-box"><canvas id="chart-worktype" data-height="200"></canvas></div>' +
      '<p class="fine">Only 42.2% of jobs are formal. Underemployed — working under 35 hours a week and wanting more — number 11.6 million.</p>' +
      sourceTag(LABOUR.source) + '</section>' +
  '</div>' +
  '<section class="card"><h2>Where joblessness is highest and lowest</h2><dl class="facts">' +
    '<div><dt>Highest — Papua</dt><dd><strong>6.96%</strong></dd></div>' +
    '<div><dt>Lowest — Bali</dt><dd><strong>1.49%</strong></dd></div>' +
    '<div><dt>Urban areas</dt><dd><strong>5.75%</strong></dd></div>' +
    '<div><dt>Rural areas</dt><dd><strong>3.47%</strong></dd></div>' +
    '</dl>' + sourceTag(LABOUR.source) + '</section>';
}

// --- Sources ------------------------------------------------------------------
export function viewSources() {
  return pageHead('Sources & methods', 'Where every number comes from', 'Arunika publishes no figure without its publisher and year. Figures were checked against the publishers’ own releases in November 2026; where two publishers disagree (for example life expectancy), the site shows both and says why.') +
  '<section class="card"><table class="src-table"><thead><tr><th>Publisher</th><th>What it covers here</th><th>Years</th></tr></thead><tbody>' +
    SOURCES.map((s) => '<tr><td><strong>' + s.name + '</strong></td><td>' + s.what + '</td><td>' + s.years + '</td></tr>').join('') +
  '</tbody></table></section>' +
  '<section class="card"><h2>Methods in brief</h2><ul class="notes">' +
    '<li>Population 2025 is BPS’s mid-year projection (284.44 million); the 2025 intercensal survey (SUPAS) counted 284.67 million — both are shown in the notes, the projection is charted.</li>' +
    '<li>GDP and inflation are World Bank World Development Indicators, current US dollars unless marked PPP.</li>' +
    '<li>Unemployment is BPS’s open unemployment rate (TPT) from the national labour force survey (Sakernas); the ILO’s modelled estimate for 2025 is lower, at 3.2%.</li>' +
    '<li>Shares labelled “calculated” are arithmetic on two published figures — for example a province’s share of the national population.</li>' +
    '<li>Nothing on this site is fetched from the network: all figures, text and charts ship in the site’s own files.</li>' +
  '</ul></section>';
}
