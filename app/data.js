// NationScope data. Every figure is a published figure, rounded, with its source
// and year attached. Series are rounded to the nearest 0.1 million people or
// US$1 billion. See the Sources & method page for the full sourcing note.

export const INDICATORS = [
  { id: 'population', name: 'Population', unit: 'million people', format: 'millions',
    about: 'People living in the country at mid-year, including all residents regardless of citizenship.',
    source: 'United Nations, World Population Prospects 2024' },
  { id: 'gdp', name: 'GDP', unit: 'US$ billion', format: 'billions',
    about: 'Gross domestic product at current prices — the value of everything produced in the country in a year.',
    source: 'IMF, World Economic Outlook, October 2025' },
  { id: 'gdpPerCapita', name: 'GDP per person', unit: 'US$', format: 'dollars',
    about: 'GDP divided by the population: a rough gauge of average income, not of how income is shared.',
    source: 'IMF, World Economic Outlook, October 2025' },
  { id: 'lifeExpectancy', name: 'Life expectancy', unit: 'years', format: 'years',
    about: 'How long a newborn could expect to live if death rates at each age stayed as they are today.',
    source: 'World Bank, World Development Indicators' },
  { id: 'unemployment', name: 'Unemployment rate', unit: '% of labour force', format: 'percent',
    about: 'People without work who are available for and looking for work, as a share of the labour force.',
    source: 'International Labour Organization, modelled estimates' },
  { id: 'inflation', name: 'Inflation', unit: '% per year', format: 'percent',
    about: 'Average rise in consumer prices over the year — how fast the cost of living went up.',
    source: 'IMF, World Economic Outlook, October 2025' },
  { id: 'internet', name: 'People using the internet', unit: '% of population', format: 'percent',
    about: 'Share of the population who used the internet in the last three months, from any device.',
    source: 'International Telecommunication Union / World Bank' },
  { id: 'medianAge', name: 'Median age', unit: 'years', format: 'years',
    about: 'The age that splits the population in half: half the people are younger, half are older.',
    source: 'United Nations, World Population Prospects 2024' },
];

// value: the figure. year: the year it describes. source: who published it.
export const COUNTRIES = [
  {
    code: 'nga', name: 'Nigeria', region: 'Africa', capital: 'Abuja',
    blurb: 'Africa’s most populous country and its largest economy by people, if not by output since the naira’s 2023–24 devaluation. A young population — half the country is under 18 — and an economy still built on oil, services and farming.',
    indicators: {
      population: { value: 232.7, year: 2024, source: 'UN World Population Prospects 2024' },
      gdp: { value: 187.8, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 807, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 54.6, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 5.4, year: 2024, source: 'ILO modelled estimate' },
      inflation: { value: 33.2, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 35.5, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 18.1, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [183.5, 188.5, 193.6, 198.8, 204.2, 209.7, 215.4, 221.2, 227.2, 232.7],
    gdpSeries: [493, 405, 376, 421, 448, 432, 441, 476, 363, 188],
  },
  {
    code: 'usa', name: 'United States', region: 'North America', capital: 'Washington, D.C.',
    blurb: 'The world’s largest economy and third most populous country. High average income, long lives by world standards, and a labour market that ran hot through 2024, with unemployment near 4% and inflation back under 3%.',
    indicators: {
      population: { value: 340.1, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 29184, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 85809, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 78.4, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 4.0, year: 2024, source: 'ILO / US Bureau of Labor Statistics' },
      inflation: { value: 2.9, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 92.0, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 38.5, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [320.7, 323.1, 325.1, 327.1, 329.0, 331.5, 332.8, 334.9, 336.8, 340.1],
    gdpSeries: [18238, 18745, 19543, 20531, 21323, 21060, 23315, 25464, 27720, 29184],
  },
  {
    code: 'chn', name: 'China', region: 'Asia', capital: 'Beijing',
    blurb: 'The world’s second-largest economy and, until 2023, its most populous country. Population has begun to shrink, prices barely rose in 2024, and the economy keeps shifting from building things toward services and high-tech manufacturing.',
    indicators: {
      population: { value: 1408.3, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 18532, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 13164, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 78.6, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 5.1, year: 2024, source: 'National Bureau of Statistics, surveyed urban rate' },
      inflation: { value: 0.2, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 77.5, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 39.7, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [1393.5, 1399.5, 1405.0, 1410.0, 1413.0, 1413.5, 1412.4, 1411.8, 1410.7, 1408.3],
    gdpSeries: [11226, 11390, 12310, 13898, 14280, 14690, 17820, 17960, 17790, 18532],
  },
  {
    code: 'ind', name: 'India', region: 'Asia', capital: 'New Delhi',
    blurb: 'The world’s most populous country since 2023 and its fastest-growing large economy. Still a low average income — about US$2,700 a person — but with a young workforce: the median Indian is under 29.',
    indicators: {
      population: { value: 1450.9, year: 2024, source: 'UN World Population Prospects 2024' },
      gdp: { value: 3910, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 2698, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 67.7, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 4.8, year: 2023, source: 'ILO modelled estimate' },
      inflation: { value: 4.7, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 55.3, year: 2023, source: 'ITU / World Bank WDI' },
      medianAge: { value: 28.7, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [1322.9, 1338.6, 1354.2, 1369.5, 1384.5, 1400.0, 1412.7, 1425.4, 1438.1, 1450.9],
    gdpSeries: [2103, 2294, 2653, 2701, 2835, 2667, 3167, 3389, 3550, 3910],
  },
  {
    code: 'bra', name: 'Brazil', region: 'South America', capital: 'Brasília',
    blurb: 'South America’s largest country by far, on both measures that matter: 212 million people and a US$2.2 trillion economy. Inflation settled near 4% in 2024 and unemployment fell to its lowest in a decade.',
    indicators: {
      population: { value: 212.0, year: 2024, source: 'UN World Population Prospects 2024' },
      gdp: { value: 2171, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 10242, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 75.9, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 6.6, year: 2024, source: 'IBGE / ILO' },
      inflation: { value: 4.4, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 81.4, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 33.6, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [204.5, 206.2, 207.8, 209.3, 210.7, 211.8, 212.6, 212.9, 212.6, 212.0],
    gdpSeries: [1802, 1796, 2063, 1916, 1873, 1448, 1670, 1920, 2174, 2171],
  },
  {
    code: 'deu', name: 'Germany', region: 'Europe', capital: 'Berlin',
    blurb: 'Europe’s largest economy and its industrial engine. An ageing population — median age over 46 — and an economy that has barely grown since 2019, though unemployment stayed low at 3.5% and inflation eased to 2.5% in 2024.',
    indicators: {
      population: { value: 84.6, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 4659, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 55057, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 81.2, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 3.5, year: 2024, source: 'ILO modelled estimate' },
      inflation: { value: 2.5, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 93.0, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 46.3, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [81.2, 82.3, 82.7, 83.0, 83.2, 83.2, 83.2, 83.8, 84.7, 84.6],
    gdpSeries: [3361, 3467, 3652, 3975, 3888, 3846, 4256, 4077, 4456, 4659],
  },
  {
    code: 'jpn', name: 'Japan', region: 'Asia', capital: 'Tokyo',
    blurb: 'The world’s oldest large population — median age past 49 — and its fourth-largest economy. People live longer here than almost anywhere: 84 years at birth. Prices rose 2.7% in 2024, high by Japan’s own recent standards.',
    indicators: {
      population: { value: 124.5, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 4026, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 32481, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 84.1, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 2.5, year: 2024, source: 'ILO modelled estimate' },
      inflation: { value: 2.7, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 84.8, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 49.3, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [127.1, 126.9, 126.7, 126.5, 126.2, 125.9, 125.7, 125.1, 124.8, 124.5],
    gdpSeries: [4379, 4937, 4930, 4954, 5118, 5058, 5005, 4256, 4213, 4026],
  },
  {
    code: 'gbr', name: 'United Kingdom', region: 'Europe', capital: 'London',
    blurb: 'The world’s sixth-largest economy and one of its most connected: 97 in 100 people are online. Growth has been slow since the pandemic, but inflation fell back to 2.5% in 2024 and unemployment held near 4%.',
    indicators: {
      population: { value: 69.3, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 3644, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 52592, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 79.6, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 4.3, year: 2024, source: 'ILO / UK Office for National Statistics' },
      inflation: { value: 2.5, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 96.7, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 40.6, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [65.1, 65.6, 66.0, 66.4, 66.8, 67.1, 67.3, 67.8, 68.7, 69.3],
    gdpSeries: [2928, 2656, 2640, 2861, 2851, 2697, 3141, 3114, 3344, 3644],
  },
  {
    code: 'ken', name: 'Kenya', region: 'Africa', capital: 'Nairobi',
    blurb: 'East Africa’s largest economy and a regional tech hub — “Silicon Savannah”. A young, fast-growing population of 55 million, with inflation down to 4.5% in 2024 and internet use still climbing from a low base.',
    indicators: {
      population: { value: 55.3, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 124.5, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 2252, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 62.8, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 5.6, year: 2024, source: 'ILO modelled estimate' },
      inflation: { value: 4.5, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 43.0, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 20.0, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [46.9, 48.0, 49.1, 50.2, 51.3, 52.4, 53.0, 53.8, 54.5, 55.3],
    gdpSeries: [64, 69, 79, 92, 100, 101, 110, 113, 108, 125],
  },
  {
    code: 'egy', name: 'Egypt', region: 'Africa', capital: 'Cairo',
    blurb: 'The Arab world’s most populous country, with 113 million people along the Nile. A hard 2024: the pound was floated, prices rose by a third, and the economy’s dollar size shrank even as it kept growing in local terms.',
    indicators: {
      population: { value: 112.7, year: 2024, source: 'World Bank WDI' },
      gdp: { value: 380.1, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      gdpPerCapita: { value: 3373, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      lifeExpectancy: { value: 70.7, year: 2023, source: 'World Bank WDI' },
      unemployment: { value: 6.6, year: 2024, source: 'CAPMAS / ILO' },
      inflation: { value: 33.5, year: 2024, source: 'IMF World Economic Outlook, Oct 2025' },
      internet: { value: 72.3, year: 2023, source: 'World Bank WDI' },
      medianAge: { value: 25.4, year: 2024, source: 'UN World Population Prospects 2024' },
    },
    populationSeries: [93.8, 96.0, 98.2, 100.4, 102.7, 105.0, 107.3, 109.5, 111.0, 112.7],
    gdpSeries: [332, 333, 239, 250, 304, 365, 424, 477, 396, 380],
  },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function indicatorById(id) {
  return INDICATORS.find((i) => i.id === id) || null;
}

// Format a raw indicator value the way the site shows it.
export function formatValue(indicatorId, value) {
  if (indicatorId === 'population') return value.toFixed(1) + 'm';
  if (indicatorId === 'gdp') return '$' + value.toLocaleString('en-US') + 'bn';
  if (indicatorId === 'gdpPerCapita') return '$' + value.toLocaleString('en-US');
  if (indicatorId === 'lifeExpectancy' || indicatorId === 'medianAge') return value.toFixed(1) + ' yrs';
  return value.toFixed(1) + '%';
}

// Rank countries on one indicator, best first (for unemployment and
// inflation, lower is better; for the rest, higher is better).
export function rankOn(indicatorId) {
  const lowerBetter = indicatorId === 'unemployment' || indicatorId === 'inflation';
  return [...COUNTRIES].sort((a, b) => {
    const d = a.indicators[indicatorId].value - b.indicators[indicatorId].value;
    return lowerBetter ? d : -d;
  });
}
