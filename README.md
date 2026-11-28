# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Amusu781/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Amusu781/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**NationScope** — a national statistics site for ten countries (Nigeria, United States, China, India, Brazil, Germany, Japan, United Kingdom, Kenya, Egypt). Eight indicators per country — population, GDP, GDP per person, life expectancy, unemployment, inflation, internet use, median age — each figure with its source and year. Country profiles with ten-year population and GDP charts, a side-by-side compare page, a ranked indicator directory, and a sources-and-method page. Plain static files under `app/`; no build step, no network requests, charts drawn as SVG from the bundled data.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the home page lists all ten countries, each linked to its profile.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=lucky-amusuvi&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
