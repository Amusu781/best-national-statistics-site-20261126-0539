// NationScope charts. Plain SVG drawn from the bundled data — no libraries,
// no network. A chart is a string of SVG markup; the views drop it into the page.

const PALETTE = ['#0f3d3e', '#e8a33d', '#1e7a4c', '#7a4a8c', '#b4552d', '#2f6f9f'];

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return { ticks, size };
}

function formatAxis(v, unit) {
  if (unit === 'billions') return v >= 1000 ? (v / 1000).toFixed(0) + 'tn' : v.toFixed(0);
  if (unit === 'millions') return v.toFixed(0);
  if (unit === 'percent') return v.toFixed(0) + '%';
  if (unit === 'dollars') return '$' + Math.round(v).toLocaleString('en-US');
  return v.toFixed(0);
}

// One or more series: { label, values, color }. Years label the x axis.
export function lineChart(series, years, unit, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const padL = 58, padR = 14, padT = 14, padB = 34;
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.08;
  min = Math.max(0, min - pad);
  max += pad;
  const { ticks } = niceTicks(min, max, 4);
  const x = (i) => padL + (i * (width - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((max - v) * (height - padT - padB)) / (max - min);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="#e7e0cd" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#43524f">${formatAxis(t, unit)}</text>`;
  }
  for (let i = 0; i < years.length; i++) {
    if (i % 2 === 0) {
      out += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#43524f">${years[i]}</text>`;
    }
  }
  series.forEach((s, si) => {
    const color = s.color || PALETTE[si % PALETTE.length];
    const points = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, i) => {
      out += `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="${color}"><title>${s.label} ${years[i]}: ${v}</title></circle>`;
    });
  });
  out += '</svg>';
  return out;
}

// Horizontal bars: rows of { label, value } sorted by value, best at the top.
export function barChart(rows, unit, opts = {}) {
  const width = opts.width || 640;
  const rowH = 34;
  const height = rows.length * rowH + 30;
  const padL = 110, padR = 70, padT = 8;
  const max = Math.max(...rows.map((r) => r.value));
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">`;
  rows.forEach((r, i) => {
    const yTop = padT + i * rowH;
    const barW = Math.max(2, ((width - padL - padR) * r.value) / max);
    const color = r.color || PALETTE[i % PALETTE.length];
    out += `<text x="${padL - 8}" y="${yTop + 16}" text-anchor="end" font-size="12" fill="#1c2b2b">${r.label}</text>`;
    out += `<rect x="${padL}" y="${yTop + 4}" width="${barW.toFixed(1)}" height="18" rx="3" fill="${color}"><title>${r.label}: ${r.value}</title></rect>`;
    out += `<text x="${padL + barW + 8}" y="${yTop + 18}" font-size="12" fill="#43524f">${r.display}</text>`;
  });
  out += '</svg>';
  return out;
}
