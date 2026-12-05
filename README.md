# VA Family Trips

A dependency-free static site of family-friendly things to do around Richmond, Virginia, across the rest of
Virginia, and in nearby states (DC, MD, PA, DE, NC, WV, TN). It uses the same design system and build setup as
[`mtw-michaelwolfgang-static`](https://github.com/mikewolfy/mtw-michaelwolfgang-static), with a green/teal palette.

## Pages
Home, Richmond, Day Trips in Virginia, Beyond Virginia, Explore (search and filters), Itineraries,
Seasonal Calendar, Free & Cheap, Rainy-Day Ideas, Tips for Trips with Kids, About.

## Run it
Requires Node 18+. No npm dependencies.

```bash
npm start        # build into ./docs and serve http://localhost:8080
node build.mjs   # build only
```

## Adding or editing places
Places live in `data/places-*.mjs`, one line per place:

```js
P(id, name, city, category, minutesFromRichmond, cost, minAge, seasons, setting, blurb, tip, url)
```

Cost is `Free`, `$`, `$$` or `$$$`; seasons is `all` or e.g. `sp,su,fa`; setting is `indoor`, `outdoor` or `both`.
Run `node build.mjs` and the cards, filters, counts, "free & cheap" and "rainy day" pages all update.
Itineraries are in `data/itineraries.mjs` (use `[[place-id]]` to link a place) and the calendar is in `data/events.mjs`.

## Deploying
Same as the personal site: GitHub Pages via the included workflow (`.github/workflows/pages.yml`, Source: GitHub Actions),
or serve the committed `docs/` folder from `main`.

The site is published at **https://vatrips.michaelwolfgang.com/** (the build writes `docs/CNAME`). Because every link is relative, it also works at a project path such as `you.github.io/repo/`.

## Accuracy
Drive times, price tiers and event dates are approximate. Verify hours and prices on each attraction's website.
