// NationScope views. A tiny hash router: #/ home, #/country/<code>,
// #/compare, #/indicators, #/about. Every control on a page works:
// the home search and table sort, the country chart switch, the compare
// picker and chart switch, the indicator ranking switch.

import { COUNTRIES, INDICATORS, YEARS, countryByCode, indicatorById, formatValue, rankOn } from './data.js';
import { lineChart, barChart } from './charts.js';

const app = document.getElementById('app');

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function setActiveNav(name) {
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === name);
  });
}

function statCard(label, value, note, source) {
  return `<div class="stat-card"><div class="label">${label}</div><div class="value">${value}</div><div class="note">${note}</div><div class="source">${source}</div></div>`;
}

// ---------- Home ----------

let homeQuery = '';
let homeSort = 'population';
let homeDir = -1; // -1: biggest first

function sortCountries(list, key, dir) {
  const lowerBetter = key === 'unemployment' || key === 'inflation';
  const d = lowerBetter ? -dir : dir;
  return [...list].sort((a, b) => (a.indicators[key].value - b.indicators[key].value) * d);
}

function renderHome() {
  setActiveNav('home');
  const totalPop = COUNTRIES.reduce((s, c) => s + c.indicators.population.value, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.indicators.gdp.value, 0);
  const longestLived = rankOn('lifeExpectancy')[0];
  const cheapest = rankOn('inflation')[0];
  const filtered = COUNTRIES.filter((c) => c.name.toLowerCase().includes(homeQuery.toLowerCase()));
  const sorted = sortCountries(filtered, homeSort, homeDir);
  const sortLabel = { population: 'Population', gdp: 'GDP', gdpPerCapita: 'GDP per person', lifeExpectancy: 'Life expectancy' }[homeSort];

  app.innerHTML = `
    <section class="hero">
      <h1>National statistics, country by country</h1>
      <p class="lede">Ten countries, eight indicators each, every figure with its source and year. Look up a country, rank them, or put two side by side.</p>
      <div class="search-row">
        <input type="search" id="country-search" placeholder="Search a country — try Nigeria or Japan" value="${escapeHtml(homeQuery)}" aria-label="Search countries">
        <select id="home-sort" aria-label="Sort the country table by">
          <option value="population" ${homeSort === 'population' ? 'selected' : ''}>Sort: population</option>
          <option value="gdp" ${homeSort === 'gdp' ? 'selected' : ''}>Sort: GDP</option>
          <option value="gdpPerCapita" ${homeSort === 'gdpPerCapita' ? 'selected' : ''}>Sort: GDP per person</option>
          <option value="lifeExpectancy" ${homeSort === 'lifeExpectancy' ? 'selected' : ''}>Sort: life expectancy</option>
        </select>
      </div>
    </section>

    <div class="stat-grid">
      ${statCard('People in these 10 countries', totalPop.toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'm', 'Over half the world’s population', 'UN World Population Prospects 2024')}
      ${statCard('Combined GDP', '$' + totalGdp.toLocaleString('en-US') + 'bn', 'About two-thirds of world output', 'IMF World Economic Outlook, Oct 2025')}
      ${statCard('Longest lives', longestLived.indicators.lifeExpectancy.value.toFixed(1) + ' years', longestLived.name, 'World Bank WDI, 2023')}
      ${statCard('Lowest inflation', cheapest.indicators.inflation.value.toFixed(1) + '%', cheapest.name + ', 2024', 'IMF World Economic Outlook, Oct 2025')}
    </div>

    <h2>All ten countries — ranked by ${sortLabel.toLowerCase()}</h2>
    <p class="small">Tap a column heading to sort. Tap a country for its full profile, charts and sources.</p>
    <div class="table-scroll"><table>
      <thead><tr>
        <th>#</th><th>Country</th><th>Region</th>
        <th class="num"><button data-sort="population">Population ↓</button></th>
        <th class="num"><button data-sort="gdp">GDP ↓</button></th>
        <th class="num"><button data-sort="gdpPerCapita">GDP / person ↓</button></th>
        <th class="num"><button data-sort="lifeExpectancy">Life exp. ↓</button></th>
      </tr></thead>
      <tbody>
        ${sorted.map((c, i) => `<tr>
          <td><span class="rank-badge">${i + 1}</span></td>
          <td class="country"><a href="#/country/${c.code}">${c.name}</a></td>
          <td>${c.region}</td>
          <td class="num">${formatValue('population', c.indicators.population.value)}</td>
          <td class="num">${formatValue('gdp', c.indicators.gdp.value)}</td>
          <td class="num">${formatValue('gdpPerCapita', c.indicators.gdpPerCapita.value)}</td>
          <td class="num">${formatValue('lifeExpectancy', c.indicators.lifeExpectancy.value)}</td>
        </tr>`).join('')}
      </tbody>
    </table></div>
    ${sorted.length === 0 ? `<p class="notice">No country matches “${escapeHtml(homeQuery)}”. Try another spelling — the ten are Nigeria, the United States, China, India, Brazil, Germany, Japan, the United Kingdom, Kenya and Egypt.</p>` : ''}
    <p class="source-line">Figures: population — UN World Population Prospects 2024; GDP and GDP per person — IMF World Economic Outlook, October 2025; life expectancy — World Bank WDI, 2023. Each country page gives the source and year of every figure.</p>
    <h2>Start with a country</h2>
    <div class="chip-row">${COUNTRIES.map((c) => `<a class="chip" href="#/country/${c.code}">${c.name}</a>`).join('')}</div>
    <p><a class="btn btn-amber" href="#/compare">Compare countries side by side →</a></p>`;

  document.getElementById('country-search').addEventListener('input', (e) => {
    homeQuery = e.target.value;
    const pos = e.target.selectionStart;
    renderHome();
    const box = document.getElementById('country-search');
    box.focus();
    box.setSelectionRange(pos, pos);
  });
  document.getElementById('home-sort').addEventListener('change', (e) => {
    homeSort = e.target.value;
    renderHome();
  });
  app.querySelectorAll('button[data-sort]').forEach((b) => {
    b.addEventListener('click', () => {
      const key = b.dataset.sort;
      if (homeSort === key) homeDir = -homeDir;
      else { homeSort = key; homeDir = -1; }
      renderHome();
    });
  });
}

// ---------- Country page ----------

let countryChart = 'population';

function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) { app.innerHTML = `<p class="notice">No country with that code. <a href="#/">Back to all countries</a>.</p>`; return; }
  setActiveNav('home');
  const popChange = ((c.populationSeries[9] / c.populationSeries[0] - 1) * 100).toFixed(1);
  const gdpChange = ((c.gdpSeries[9] / c.gdpSeries[0] - 1) * 100).toFixed(1);
  const isPop = countryChart === 'population';
  const chartSeries = isPop
    ? [{ label: c.name, values: c.populationSeries }]
    : [{ label: c.name, values: c.gdpSeries }];
  const chartUnit = isPop ? 'millions' : 'billions';
  const chartTitle = isPop ? `Population, 2015–2024 (millions)` : `GDP, 2015–2024 (US$ billion)`;
  const chartNote = isPop
    ? `Population ${popChange >= 0 ? 'grew' : 'fell'} ${Math.abs(popChange)}% over the decade.`
    : `GDP in dollars ${gdpChange >= 0 ? 'grew' : 'fell'} ${Math.abs(gdpChange)}% over the decade.`;
  const gdpPcRows = rankOn('gdpPerCapita').map((o) => ({
    label: o.name, value: o.indicators.gdpPerCapita.value,
    display: formatValue('gdpPerCapita', o.indicators.gdpPerCapita.value),
    color: o.code === c.code ? '#e8a33d' : '#0f3d3e',
  }));

  app.innerHTML = `
    <p class="crumb"><a href="#/">Countries</a> › ${c.name}</p>
    <p class="kicker">${c.region} · Capital ${c.capital}</p>
    <h1>${c.name} in numbers</h1>
    <p class="page-intro">${c.blurb}</p>
    <div class="stat-grid">
      ${INDICATORS.map((ind) => {
        const f = c.indicators[ind.id];
        return statCard(ind.name, formatValue(ind.id, f.value), ind.unit + ' · ' + f.year, 'Source: ' + f.source);
      }).join('')}
    </div>
    <div class="chart-card">
      <h3>${chartTitle}</h3>
      <div class="chart-toggle" role="group" aria-label="Choose the chart">
        <button data-chart="population" aria-pressed="${isPop}">Population</button>
        <button data-chart="gdp" aria-pressed="${!isPop}">GDP</button>
      </div>
      ${lineChart(chartSeries, YEARS, chartUnit)}
      <p class="small">${chartNote} Source: ${isPop ? 'UN World Population Prospects 2024' : 'IMF World Economic Outlook, October 2025'}. Values rounded.</p>
    </div>
    <div class="chart-card">
      <h3>GDP per person — ${c.name} against the other nine</h3>
      ${barChart(gdpPcRows, 'dollars')}
      <p class="small">${c.name} is ranked ${rankOn('gdpPerCapita').findIndex((o) => o.code === c.code) + 1} of 10 on GDP per person. Source: IMF World Economic Outlook, October 2025.</p>
    </div>
    <h2>Compare ${c.name} with another country</h2>
    <div class="chip-row">${COUNTRIES.filter((o) => o.code !== c.code).map((o) => `<a class="chip" href="#/compare?c=${c.code},${o.code}">${o.name}</a>`).join('')}</div>
    <p class="source-line">Every figure above names its source and year. Full sourcing notes: <a href="#/about">Sources &amp; method</a>.</p>`;

  app.querySelectorAll('button[data-chart]').forEach((b) => {
    b.addEventListener('click', () => { countryChart = b.dataset.chart; renderCountry(code); });
  });
}

// ---------- Compare ----------

let compareCodes = ['usa', 'chn', 'nga'];
let compareChart = 'population';

function renderCompare() {
  setActiveNav('compare');
  const picked = compareCodes.map(countryByCode).filter(Boolean);
  const chartSeries = picked.map((c) => ({
    label: c.name,
    values: compareChart === 'population' ? c.populationSeries : c.gdpSeries,
  }));
  const chartUnit = compareChart === 'population' ? 'millions' : 'billions';
  const best = {};
  for (const ind of INDICATORS) {
    const ranked = rankOn(ind.id).filter((c) => compareCodes.includes(c.code));
    best[ind.id] = ranked[0].code;
  }
  app.innerHTML = `
    <p class="kicker">Side by side</p>
    <h1>Compare countries</h1>
    <p class="page-intro">Tick two or three countries and every indicator lines up beside the others. The best figure in each row is marked.</p>
    <div class="compare-pick">
      ${COUNTRIES.map((c) => `<label><input type="checkbox" data-code="${c.code}" ${compareCodes.includes(c.code) ? 'checked' : ''}> ${c.name}</label>`).join('')}
    </div>
    ${picked.length < 2 ? `<p class="notice">Pick at least two countries to compare.</p>` : `
    <div class="table-scroll"><table>
      <thead><tr><th>Indicator</th>${picked.map((c) => `<th class="num"><a href="#/country/${c.code}" style="color:#fff">${c.name}</a></th>`).join('')}</tr></thead>
      <tbody>
        ${INDICATORS.map((ind) => `<tr><td>${ind.name} <span class="small">(${ind.unit})</span></td>${picked.map((c) => {
          const f = c.indicators[ind.id];
          const isBest = best[ind.id] === c.code;
          return `<td class="num">${formatValue(ind.id, f.value)}${isBest ? ' <span class="diff-up">★ best</span>' : ''}<br><span class="small">${f.year} · ${f.source}</span></td>`;
        }).join('')}</tr>`).join('')}
      </tbody>
    </table></div>
    <div class="chart-card">
      <h3>${compareChart === 'population' ? 'Population, 2015–2024 (millions)' : 'GDP, 2015–2024 (US$ billion)'}</h3>
      <div class="chart-toggle" role="group" aria-label="Choose the chart">
        <button data-chart="population" aria-pressed="${compareChart === 'population'}">Population</button>
        <button data-chart="gdp" aria-pressed="${compareChart === 'gdp'}">GDP</button>
      </div>
      ${lineChart(chartSeries, YEARS, chartUnit)}
      <div class="legend">${chartSeries.map((s, i) => `<span><span class="swatch" style="background:${['#0f3d3e', '#e8a33d', '#1e7a4c'][i % 3]}"></span>${s.label}</span>`).join('')}</div>
      <p class="small">Source: ${compareChart === 'population' ? 'UN World Population Prospects 2024' : 'IMF World Economic Outlook, October 2025'}. Values rounded.</p>
    </div>`}
    <p><a class="btn" href="#/">Back to all countries</a></p>`;

  app.querySelectorAll('input[data-code]').forEach((box) => {
    box.addEventListener('change', () => {
      const code = box.dataset.code;
      if (box.checked) {
        if (compareCodes.length >= 3) { box.checked = false; return; }
        compareCodes.push(code);
      } else {
        compareCodes = compareCodes.filter((x) => x !== code);
      }
      renderCompare();
    });
  });
  app.querySelectorAll('button[data-chart]').forEach((b) => {
    b.addEventListener('click', () => { compareChart = b.dataset.chart; renderCompare(); });
  });
}

// ---------- Indicators ----------

let rankingIndicator = 'gdpPerCapita';

function renderIndicators() {
  setActiveNav('indicators');
  const ind = indicatorById(rankingIndicator);
  const ranked = rankOn(rankingIndicator);
  app.innerHTML = `
    <p class="kicker">What we measure</p>
    <h1>Eight indicators, explained</h1>
    <p class="page-intro">Each indicator is defined in plain words, with its source and the three countries that lead on it. The chart ranks all ten.</p>
    <div class="chart-card">
      <h3>Ranking: ${ind.name} (${ind.unit})</h3>
      <div class="chart-toggle" role="group" aria-label="Choose the indicator to rank">
        ${INDICATORS.map((i) => `<button data-ind="${i.id}" aria-pressed="${i.id === rankingIndicator}">${i.name}</button>`).join('')}
      </div>
      ${barChart(ranked.map((c) => ({
        label: c.name, value: c.indicators[rankingIndicator].value,
        display: formatValue(rankingIndicator, c.indicators[rankingIndicator].value),
      })), ind.format === 'dollars' ? 'dollars' : ind.format === 'billions' ? 'billions' : ind.format === 'millions' ? 'millions' : 'percent')}
      <p class="small">${ind.about} Source: ${ind.source}. ${rankingIndicator === 'unemployment' || rankingIndicator === 'inflation' ? 'Lower is better here.' : 'Higher is better here.'}</p>
    </div>
    <div class="ind-grid">
      ${INDICATORS.map((i) => {
        const top3 = rankOn(i.id).slice(0, 3);
        return `<div class="ind-card"><h3>${i.name}</h3><p>${i.about}</p>
          <p class="small">Unit: ${i.unit} · Source: ${i.source}</p>
          <ol class="top3">${top3.map((c) => `<li><a href="#/country/${c.code}">${c.name}</a> — ${formatValue(i.id, c.indicators[i.id].value)} (${c.indicators[i.id].year})</li>`).join('')}</ol></div>`;
      }).join('')}
    </div>`;
  app.querySelectorAll('button[data-ind]').forEach((b) => {
    b.addEventListener('click', () => { rankingIndicator = b.dataset.ind; renderIndicators(); });
  });
}

// ---------- About ----------

function renderAbout() {
  setActiveNav('about');
  app.innerHTML = `
    <p class="kicker">Sources &amp; method</p>
    <h1>Where the numbers come from</h1>
    <p class="page-intro">NationScope is an original site built from published statistics. It takes no live feed: every figure on it was published by one of the bodies below, and each figure names its source and year where it appears.</p>
    <h2>Sources</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>Publisher</th><th>What it supplies</th><th>Edition used</th></tr></thead>
      <tbody>
        <tr><td>United Nations</td><td>Population, median age</td><td>World Population Prospects 2024</td></tr>
        <tr><td>International Monetary Fund</td><td>GDP, GDP per person, inflation</td><td>World Economic Outlook, October 2025</td></tr>
        <tr><td>World Bank</td><td>Life expectancy, internet use, population</td><td>World Development Indicators, 2023–2024</td></tr>
        <tr><td>International Labour Organization</td><td>Unemployment (modelled estimates)</td><td>ILO modelled estimates, 2023–2024</td></tr>
        <tr><td>International Telecommunication Union</td><td>Internet use</td><td>ITU / World Bank, 2023</td></tr>
        <tr><td>National statistics offices</td><td>Unemployment where noted (USA, China, Brazil, UK, Egypt)</td><td>As cited on each country page</td></tr>
      </tbody>
    </table></div>
    <h2>How figures are shown</h2>
    <p>Figures are rounded for reading: population to the nearest 0.1 million, GDP to the nearest US$1 billion, rates to one decimal place. Rounding is why a figure here may differ in the last digit from the publisher’s own table. GDP is nominal, in current US dollars — so a currency devaluation shrinks a country’s dollar GDP even when its economy grew in local terms (Nigeria and Egypt in 2024 are the examples on this site).</p>
    <p>Unemployment figures mix national survey rates and ILO modelled estimates; the source line on each country page says which. Modelled estimates let countries be compared on the same basis, but they are estimates, not counts.</p>
    <h2>What this site is not</h2>
    <p>It is not affiliated with the UN, the IMF, the World Bank, the ILO or the ITU, and it is not a live database — figures are as published in the editions above. For decisions that turn on a number, check the publisher’s own table first.</p>
    <h2>How to cite it</h2>
    <p>“NationScope, national statistics for ten countries. Figures: UN World Population Prospects 2024; IMF World Economic Outlook, October 2025; World Bank World Development Indicators.”</p>
    <p><a class="btn" href="#/">Browse the countries →</a></p>`;
}

// ---------- Router ----------

function route() {
  const hash = location.hash || '#/';
  const parts = hash.slice(2).split('/');
  if (parts[0] === 'country' && parts[1]) { renderCountry(parts[1]); return; }
  if (parts[0] === 'compare') {
    const q = new URLSearchParams(location.hash.split('?')[1] || '');
    const wanted = (q.get('c') || '').split(',').filter((x) => countryByCode(x));
    if (wanted.length >= 2) compareCodes = wanted.slice(0, 3);
    renderCompare();
    return;
  }
  if (parts[0] === 'indicators') { renderIndicators(); return; }
  if (parts[0] === 'about') { renderAbout(); return; }
  renderHome();
}

export function start() {
  window.addEventListener('hashchange', route);
  route();
}
