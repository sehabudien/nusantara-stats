// Arunika — every figure on this site, with its source and year.
// All figures were checked against the publisher's own releases in November 2026.
// Nothing here is estimated by this site: a value marked "calculated" is arithmetic
// on two published figures, and says so next to it.

export const META = {
  siteName: 'Arunika',
  country: 'Indonesia',
  tagline: 'Indonesia in figures, read in clear light.',
  updated: 'November 2026',
  note: 'An original, independent site. Not affiliated with BPS — Statistics Indonesia, the World Bank, or UNDP.',
};

export const SOURCES = [
  { id: 'bps', name: 'BPS — Statistics Indonesia', what: 'Population, poverty, labour force (Sakernas), HDI', years: '2024–2025' },
  { id: 'wb', name: 'World Bank — World Development Indicators', what: 'GDP, GDP per capita, inflation, literacy, internet use, Gini', years: '2020–2025' },
  { id: 'undp', name: 'UNDP — Human Development Report', what: 'Human Development Index components', years: '2023' },
  { id: 'un', name: 'United Nations — World Population Prospects', what: 'Age structure', years: '2026' },
  { id: 'dukcapil', name: 'Dukcapil — Ministry of Home Affairs', what: 'Registered residents by island group', years: '2025' },
];

// --- Population -------------------------------------------------------------
export const POPULATION = {
  totalMillions: 284.44,
  totalLabel: '284.44 million',
  totalSource: 'BPS, mid-year projection 2025',
  growthPct: 1.08,
  growthSource: 'BPS, SUPAS 2025',
  rankWorld: 4,
  rankSource: 'BPS, 2025',
  provinces: 38,
  provincesSource: 'BPS, 2024',
  islands: '17,000+',
  islandsSource: 'BPS, 2025',
  // Census counts and BPS mid-year figures. 1961 and 2005 are census counts;
  // 2020 is the census count; 2024 and 2025 are BPS mid-year figures.
  trend: [
    { year: 1961, value: 97.1, kind: 'census' },
    { year: 2005, value: 218.9, kind: 'census' },
    { year: 2020, value: 270.2, kind: 'census' },
    { year: 2024, value: 281.6, kind: 'mid-year' },
    { year: 2025, value: 284.4, kind: 'mid-year' },
  ],
  trendSource: 'BPS, censuses and mid-year figures 1961–2025',
  age: [
    { label: '0–14 years', value: 23.9 },
    { label: '15–64 years', value: 68.3 },
    { label: '65+ years', value: 7.8 },
  ],
  ageSource: 'UN World Population Prospects, 2026',
  urbanPct: 59.2,
  ruralPct: 40.8,
  urbanSource: 'World Bank, 2024',
  javaSharePct: 55.8,
  sumatraSharePct: 21.9,
  islandShareSource: 'Dukcapil, 2025',
};

// --- Economy ----------------------------------------------------------------
export const ECONOMY = {
  gdpTrillionUsd: 1.4,
  gdpLabel: 'US$1.40 trillion',
  gdpSource: 'World Bank, 2024',
  gdpRankWorld: 16,
  gdpRankSource: 'World Bank, 2024',
  gdpPerCapitaUsd: 4925,
  gdpPerCapitaLabel: 'US$4,925',
  gdpPerCapitaSource: 'World Bank, 2024',
  gdpPerCapitaPppUsd: 16515,
  gdpPerCapitaPppLabel: 'US$16,515',
  gdpPerCapitaPppSource: 'World Bank, 2024',
  gniPerCapitaUsd: 4910,
  gniPerCapitaLabel: 'US$4,910',
  gniPerCapitaSource: 'World Bank, 2024',
  growthPct: 5.03,
  growthSource: 'World Bank, 2024',
  gdp2020TrillionUsd: 1.06,
  gdp2020Source: 'World Bank, 2020',
  // CPI inflation, annual average, World Bank series.
  inflation: [
    { year: 2021, value: 1.56 },
    { year: 2022, value: 4.21 },
    { year: 2023, value: 3.67 },
    { year: 2024, value: 2.18 },
    { year: 2025, value: 1.91 },
  ],
  inflationSource: 'World Bank, CPI inflation 2021–2025',
  povertyMar2025Pct: 8.47,
  povertySep2025Pct: 8.25,
  povertyPeopleMillions: 23.36,
  povertyLineRupiah: 609160,
  povertySource: 'BPS, March and September 2025',
  povertyRuralPct: 11.03,
  povertyUrbanPct: 6.73,
  povertySplitSource: 'BPS, 2025',
  gini: 34.4,
  giniSource: 'World Bank, 2025',
};

// --- Provinces --------------------------------------------------------------
// Populations are BPS mid-2024 figures. Capitals and densities are BPS 2024.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', region: 'Java', population: 50.345, density: 1359 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', population: 41.815, density: 870 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', population: 37.892, density: 1104 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', population: 15.589, density: 215 },
  { name: 'Banten', capital: 'Serang', region: 'Java', population: 12.431, density: 1329 },
  { name: 'Jakarta', capital: 'Central Jakarta', region: 'Java', population: 10.685, density: 16165 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', population: 9.5, density: null },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', population: 9.2, density: null },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', population: 6.728, density: 75 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', population: 5.836, density: 139 },
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', population: 5.555, density: 98 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', population: 3.76, density: 1186 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', population: 3.724, density: 76 },
];
export const PROVINCES_SOURCE = 'BPS, mid-2024 (South Sulawesi and Lampung: BPS 2024 estimates, rounded)';
export const SMALLEST_PROVINCE = { name: 'South Papua', population: 0.542 };
export const SMALLEST_SOURCE = 'BPS, mid-2024';

// --- Labour -----------------------------------------------------------------
export const LABOUR = {
  unemploymentAug2025Pct: 4.85,
  unemploymentFeb2025Pct: 4.76,
  unemployedMillions: 7.46,
  labourForceMillions: 154,
  employedMillions: 146.54,
  youthPct: 16.9,
  youthSource: 'BPS, Sakernas August 2025 (ages 15–24)',
  underemployedPct: 7.91,
  underemployedMillions: 11.6,
  partTimePct: 24.77,
  fullTimePct: 67.32,
  formalPct: 42.2,
  avgWageRupiah: 3330000,
  urbanTptPct: 5.75,
  ruralTptPct: 3.47,
  highestProvince: { name: 'Papua', value: 6.96 },
  lowestProvince: { name: 'Bali', value: 1.49 },
  source: 'BPS, Sakernas August 2025',
};

// --- Health and education ---------------------------------------------------
export const HEALTH_EDU = {
  hdi2025: 75.9,
  hdi2024: 75.02,
  hdiCategory: 'High',
  hdiSource: 'BPS, 2025',
  lifeExpectancyYears: 74.47,
  lifeExpectancySource: 'BPS, 2025',
  meanSchoolingYears: 9.07,
  meanSchoolingSource: 'BPS, 2025',
  expectedSchoolingYears: 13.3,
  expectedSchoolingSource: 'BPS, 2025',
  literacyPct: 96,
  literacySource: 'World Bank, 2020',
  primaryCompletionPct: 98.1,
  primaryCompletionSource: 'World Bank, 2023',
  tertiaryEnrolmentPct: 44.9,
  tertiaryEnrolmentSource: 'World Bank, 2023',
  internetUsersPct: 72.8,
  internetUsersSource: 'World Bank, 2024',
  maternalMortalityPer100k: 140,
  maternalMortalitySource: 'World Bank, 2023',
  hdiUndp: 0.728,
  hdiUndpSource: 'UNDP, 2023',
};
