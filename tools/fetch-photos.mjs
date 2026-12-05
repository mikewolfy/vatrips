#!/usr/bin/env node
// One-off helper: for each place, find the lead photo of its Wikipedia article, keep it only if it is a freely
// licensed Wikimedia Commons file, download a 500px copy and record author + license in data/photos.json.
// Re-runnable: places already in photos.json are skipped. Usage: node tools/fetch-photos.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/images/places');
const dbFile = join(root, 'data/photos.json');
mkdirSync(outDir, { recursive: true });
const UA = 'vatrips-site-builder/1.0 (family trips guide; static site)';
const db = existsSync(dbFile) ? JSON.parse(readFileSync(dbFile, 'utf8')) : {};
const skipped = existsSync(join(root, 'data/photos-skipped.json')) ? JSON.parse(readFileSync(join(root, 'data/photos-skipped.json'), 'utf8')) : {};

const TITLES = {
  maymont: 'Maymont', smv: 'Science Museum of Virginia', cmor: "Children's Museum of Richmond", vmfa: 'Virginia Museum of Fine Arts',
  lewisginter: 'Lewis Ginter Botanical Garden', belleisle: 'Belle Isle (Richmond, Virginia)', 'capital-trail': 'Virginia Capital Trail',
  capitol: 'Virginia State Capitol', acwm: 'American Civil War Museum', rnbp: 'Richmond National Battlefield Park',
  'maggie-walker': 'Maggie L. Walker National Historic Site', bhmcv: 'Black History Museum and Cultural Center of Virginia',
  poe: 'Edgar Allan Poe Museum', vmhc: 'Virginia Museum of History & Culture', 'holocaust-museum': 'Virginia Holocaust Museum',
  hollywood: 'Hollywood Cemetery (Richmond, Virginia)', 'church-hill': "St. John's Church (Richmond, Virginia)", agecroft: 'Agecroft Hall',
  byrd: 'Byrd Theatre', carytown: 'Carytown', 'flying-squirrels': 'Richmond Flying Squirrels', 'kings-dominion': 'Kings Dominion',
  'pocahontas-sp': 'Pocahontas State Park', henricus: 'Henricus Historical Park', 'metro-zoo': 'Metro Richmond Zoo',
  'petersburg-battlefield': 'Petersburg National Battlefield', pamplin: 'Pamplin Historical Park', 'powhatan-sp': 'Powhatan State Park',
  'dogwood-dell': 'Dogwood Dell',
  'colonial-williamsburg': 'Colonial Williamsburg', 'busch-gardens': 'Busch Gardens Williamsburg', 'water-country': 'Water Country USA',
  jamestown: 'Jamestown Settlement', yorktown: 'Yorktown Battlefield', vlm: 'Virginia Living Museum', mariners: "The Mariners' Museum and Park",
  vasc: 'Virginia Air & Space Science Center', 'fort-monroe': 'Fort Monroe',
  nauticus: 'Nauticus', 'norfolk-botanical': 'Norfolk Botanical Garden', 'virginia-zoo': 'Virginia Zoo', chrysler: 'Chrysler Museum of Art',
  'virginia-beach': 'Virginia Beach Boardwalk', 'virginia-aquarium': 'Virginia Aquarium & Marine Science Center', 'first-landing': 'First Landing State Park',
  fredericksburg: 'Fredericksburg, Virginia', 'fredericksburg-battlefield': 'Fredericksburg and Spotsylvania National Military Park',
  'ferry-farm': 'Ferry Farm', 'stratford-hall': 'Stratford Hall (Virginia)', westmoreland: 'Westmoreland State Park', 'mount-vernon': 'Mount Vernon',
  manassas: 'Manassas National Battlefield Park', 'udvar-hazy': 'Steven F. Udvar-Hazy Center', 'old-town-alexandria': 'Old Town Alexandria',
  'great-falls': 'Great Falls Park',
  monticello: 'Monticello', highland: 'Highland (Charlottesville, Virginia)', 'michie-tavern': 'Michie Tavern',
  'downtown-mall': 'Downtown Mall (Charlottesville, Virginia)', 'carter-mountain': 'Carter Mountain Orchard', 'lake-anna': 'Lake Anna State Park',
  'bear-creek': 'Bear Creek Lake State Park', 'high-bridge': 'High Bridge Trail State Park',
  appomattox: 'Appomattox Court House National Historical Park', wintergreen: 'Wintergreen Resort',
  'shenandoah-np': 'Shenandoah National Park', 'luray-caverns': 'Luray Caverns', 'skyline-caverns': 'Skyline Caverns', massanutten: 'Massanutten Resort',
  staunton: 'Frontier Culture Museum', 'natural-bridge': 'Natural Bridge (Virginia)', 'virginia-safari-park': 'Virginia Safari Park',
  roanoke: 'Mill Mountain Star', 'blue-ridge-parkway': 'Humpback Rocks',
  'chincoteague-va': 'Assateague Island', 'grayson-highlands': 'Grayson Highlands State Park', 'virginia-creeper': 'Virginia Creeper Trail',
  'hungry-mother': 'Hungry Mother State Park',
  'dc-mall': 'National Mall', 'national-zoo': 'Smithsonian National Zoological Park', 'cherry-blossoms': 'National Cherry Blossom Festival',
  'spy-museum': 'International Spy Museum',
  'baltimore-inner-harbor': 'National Aquarium', 'maryland-science-center': 'Maryland Science Center', 'fort-mchenry': 'Fort McHenry',
  annapolis: 'Annapolis, Maryland', 'calvert-cliffs': 'Calvert Cliffs State Park', 'st-michaels': 'Chesapeake Bay Maritime Museum',
  'ocean-city': 'Ocean City, Maryland', 'assateague-md': 'Assateague Island National Seashore', antietam: 'Antietam National Battlefield',
  frederick: 'Frederick, Maryland',
  gettysburg: 'Gettysburg National Military Park', hersheypark: 'Hersheypark', 'dutch-wonderland': 'Dutch Wonderland', longwood: 'Longwood Gardens',
  philadelphia: 'Independence National Historical Park', 'cape-henlopen': 'Cape Henlopen State Park',
  'raleigh-natural-sciences': 'North Carolina Museum of Natural Sciences', marbles: 'Marbles Kids Museum',
  'museum-life-science': 'Museum of Life and Science', 'nc-zoo': 'North Carolina Zoo', 'outer-banks': 'Outer Banks',
  'jockeys-ridge': "Jockey's Ridge State Park", 'wright-brothers': 'Wright Brothers National Memorial',
  'carolina-beach': 'Carolina Beach, North Carolina', carowinds: 'Carowinds', biltmore: 'Biltmore Estate', 'grandfather-mountain': 'Grandfather Mountain',
  'harpers-ferry': 'Harpers Ferry National Historical Park', 'new-river-gorge': 'New River Gorge National Park and Preserve',
  'canal-walk': 'Haxall Canal', 'state-fair': 'State Fair of Virginia', 'scotchtown': 'Scotchtown', 'tuckahoe': 'Tuckahoe Plantation', 'va-war-memorial': 'Virginia War Memorial', 'slave-trail': 'Richmond Slave Trail', 'jamestown-ferry': 'Jamestown–Scotland Ferry', 'chippokes': 'Chippokes Plantation State Park', 'bacons-castle': "Bacon's Castle", 'shirley-plantation': 'Shirley Plantation', 'berkeley': 'Berkeley Plantation', 'ocean-breeze': 'Ocean Breeze Waterpark', 'chiles-peach': 'Chiles Peach Orchard', 'luray-zoo': 'Luray Zoo', 'shenandoah-caverns': 'Shenandoah Caverns', 'dinosaur-land': 'Dinosaur Land', 'shenandoah-river-sp': 'Shenandoah River State Park', 'lexington': 'Lexington, Virginia', 'peaks-of-otter': 'Peaks of Otter', 'dday-memorial': 'National D-Day Memorial', 'booker-t-washington': 'Booker T. Washington National Monument', 'smith-mountain-lake': 'Smith Mountain Lake State Park', 'monuments-night': 'Lincoln Memorial', 'us-botanic': 'United States Botanic Garden', 'building-museum': 'National Building Museum', 'sandy-point': 'Sandy Point State Park', 'deep-creek': 'Deep Creek Lake', 'port-discovery': "Port Discovery Children's Museum", 'maryland-zoo': 'Maryland Zoo', 'strasburg': 'Strasburg Rail Road', 'please-touch': 'Please Touch Museum', 'valley-forge': 'Valley Forge National Historical Park', 'rehoboth': 'Rehoboth Beach, Delaware', 'nc-aquarium-ri': 'North Carolina Aquarium on Roanoke Island', 'cape-hatteras': 'Cape Hatteras Light', 'corolla': 'Corolla, North Carolina', 'whitewater-center': 'U.S. National Whitewater Center', 'battleship-nc': 'USS North Carolina (BB-55)', 'blackwater-falls': 'Blackwater Falls State Park', 'berkeley-springs': 'Berkeley Springs, West Virginia', 'chattanooga': 'Chattanooga, Tennessee', 'niagara': 'Niagara Falls', 'myrtle-beach': 'Myrtle Beach, South Carolina', 'charleston': 'Charleston, South Carolina', 'savannah': 'Savannah, Georgia', 'universal-orlando': 'Universal Orlando', 'kennedy-space-center': 'Kennedy Space Center Visitor Complex', 'st-augustine': 'St. Augustine, Florida',
  nyc: 'New York City', 'disney-world': 'Walt Disney World', 'bryce-resort': 'Bryce Resort', 'homestead-ski': 'The Omni Homestead Resort',
  'cass-railroad': 'Cass Scenic Railroad State Park', smokies: 'Great Smoky Mountains National Park', dollywood: 'Dollywood',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.status === 429 || (r.status === 200 && (r.headers.get('content-type') || '').includes('text/plain') && url.includes('api.php'))) {
      await sleep(15000 * (i + 1)); continue;
    }
    return r;
  }
  return null;
}
const text = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

for (const [id, title] of Object.entries(TITLES)) {
  if (db[id] || skipped[id]) continue;
  const skip = (why) => { skipped[id] = why; writeFileSync(join(root, 'data/photos-skipped.json'), JSON.stringify(skipped, null, 1)); console.log('skip', id, why); };
  try {
    const sr = await get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
    if (!sr || !sr.ok) { skip('no article'); await sleep(1200); continue; }
    const s = await sr.json();
    const thumb = s.thumbnail && s.thumbnail.source;
    if (s.type === 'disambiguation' || !thumb) { skip('no image'); continue; }
    const m = thumb.match(/\/wikipedia\/commons\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)\//);
    if (!m) { skip('image not on Commons'); continue; }
    const file = decodeURIComponent(m[1]);
    const ir = await get(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent('File:' + file)}&prop=imageinfo&iiprop=extmetadata|url&format=json&formatversion=2`);
    if (!ir) { skip('license lookup failed'); continue; }
    const info = (await ir.json()).query.pages[0].imageinfo?.[0];
    const md = info?.extmetadata || {};
    const lic = text(md.LicenseShortName?.value);
    const free = /^(CC BY|CC BY-SA|CC0|Public domain|PD|Copyrighted free use|GFDL)/i.test(lic) && md.NonFree?.value !== 'true';
    if (!free) { skip('license: ' + lic); continue; }
    const url500 = thumb.replace(/\/\d+px-/, '/500px-').split('?')[0];
    const dr = await get(url500);
    if (!dr || !dr.ok) { skip('download ' + (dr && dr.status)); continue; }
    const ext = (file.match(/\.(jpe?g|png|webp)$/i) || [, 'jpg'])[1].toLowerCase().replace('jpeg', 'jpg');
    const rel = `${id}.${/svg/i.test(file) ? 'png' : ext}`;
    writeFileSync(join(outDir, rel), Buffer.from(await dr.arrayBuffer()));
    db[id] = {
      file: rel, title: file.replace(/\.[a-z]+$/i, '').replace(/_/g, ' '), author: text(md.Artist?.value) || 'Unknown author',
      license: lic, licenseUrl: md.LicenseUrl?.value || '', page: info.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
    };
    writeFileSync(dbFile, JSON.stringify(db, null, 1));
    console.log('ok  ', id, '←', file, '|', lic);
  } catch (e) { console.log('err ', id, e.message); }
  await sleep(1500);
}
console.log('done', Object.keys(db).length, 'photos');
