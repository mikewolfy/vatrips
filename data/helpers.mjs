// Tiny helper so the place lists below stay compact and readable.
//   place(id, name, city, category, minutesFromRichmond, cost, minAge, seasons, setting, blurb, tip, url?)
// cost:     'Free' | '$' | '$$' | '$$$'   (rough per-person tiers, see the "Planning" page)
// minAge:   youngest age that genuinely enjoys it (0 = all ages)
// seasons:  'all' or any of 'sp,su,fa,wi' joined by commas
// setting:  'indoor' | 'outdoor' | 'both'
export const CATEGORIES = [
  { name: 'Museums & Science', icon: '🔬', blurb: 'Hands-on exhibits, planetariums and rainy-day winners.' },
  { name: 'Nature & Hiking', icon: '🥾', blurb: 'Trails, gardens, caves, rivers and mountain views.' },
  { name: 'History', icon: '🏛️', blurb: 'Colonial towns, battlefields, homes and living history.' },
  { name: 'Theme & Water Parks', icon: '🎢', blurb: 'Coasters, splash pads and full-day thrills.' },
  { name: 'Beaches & Water', icon: '🏖️', blurb: 'Oceanfront, lakes, tubing and boating.' },
  { name: 'Animals', icon: '🦒', blurb: 'Zoos, aquariums, wild ponies and wildlife.' },
  { name: 'Farms & Food', icon: '🍎', blurb: 'Pick-your-own, markets and orchard days.' },
  { name: 'Arts & Fun', icon: '🎭', blurb: 'Art, theatre, movies and family entertainment.' },
  { name: 'Sports & Events', icon: '⚾', blurb: 'Ball games, races and big annual events.' },
  { name: 'Skiing & Snow', icon: '⛷️', blurb: 'Ski slopes, snow tubing and winter fun.' },
  { name: 'Cities & Towns', icon: '🏙️', blurb: 'Walkable downtowns worth a whole day.' },
];

export const place = (id, name, city, category, mins, cost, minAge, seasons, setting, blurb, tip, url = '') => ({
  id, name, city, category, mins, cost, minAge,
  seasons: seasons === 'all' ? ['sp', 'su', 'fa', 'wi'] : seasons.split(','),
  setting, blurb, tip, url,
});

/** Tag a list of rows with a state and region. */
export const group = (state, region, rows) => rows.map((r) => ({ ...r, state: r.state || state, region }));

/** Override the state for one place inside a group (e.g. a Delaware beach in a Pennsylvania/Delaware group). */
export const inState = (state, row) => ({ ...row, state });
