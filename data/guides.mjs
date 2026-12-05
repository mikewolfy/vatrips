// Destination itinerary guides: several attractions in one area, planned as a day or a weekend.
// Use [[place-id]] inside text to link to a place page. `stops` lists place ids for the map.
const T = (when, text) => [when, text];

export const GUIDES = [
  {
    id: 'washington-dc', title: 'Washington, DC', icon: '🗽', from: 'About 2 hours', length: 'One long day or a weekend',
    blurb: 'Free museums, monuments and a zoo, all within a few miles. Pick two or three anchors per day and skip the rest.',
    base: 'Drive to a Metro station outside the city (or take Amtrak from Richmond) and ride in. Parking downtown is expensive and slow.',
    stay: 'A hotel near a Metro line in Arlington or Alexandria is usually cheaper than downtown and easy to reach.',
    tips: ['Most Smithsonian museums are free but some need free timed passes; check ahead.', 'The Mall is longer than it looks. Count on about a mile between the Capitol and the Lincoln Memorial.', 'Bring snacks and water; food on the Mall is pricey.', 'Summers are hot, so save outdoor monuments for early morning or evening.'],
    days: [
      { label: 'Day 1: The Mall', steps: [
        T('9:00', 'Start at the [[dc-mall]] with one or two Smithsonian museums. Natural History and Air and Space are the usual kid favorites.'),
        T('12:30', 'Picnic on the grass or eat in a museum cafe, then walk toward the Washington Monument.'),
        T('2:00', 'Add [[us-botanic]] for a cool, quiet indoor garden break, or the [[building-museum]] if kids need to move.'),
        T('Evening', 'See the [[monuments-night]] when the crowds thin and the lighting makes them feel bigger.'),
      ]},
      { label: 'Day 2: Animals & history', steps: [
        T('9:00', 'Get to the [[national-zoo]] when it opens, see the big animals first, and finish by early afternoon.'),
        T('2:30', 'Visit the [[nmaahc]] with timed passes, or the [[spy-museum]] for older kids.'),
        T('Late', 'Drive home before the evening rush, or stay for dinner and beat it later.'),
      ]},
    ],
    stops: ['dc-mall', 'us-botanic', 'building-museum', 'monuments-night', 'national-zoo', 'nmaahc', 'spy-museum'],
  },
  {
    id: 'baltimore', title: 'Baltimore', icon: '🦀', from: 'About 2.5–3 hours', length: 'One day or an easy weekend',
    blurb: 'The Inner Harbor packs an aquarium, science center and a historic fort into a walkable waterfront.',
    base: 'Park once near the harbor and walk, or use the free Charm City Circulator shuttle.',
    stay: 'A harbor-area hotel makes the weekend version easy; Fells Point and Federal Hill have restaurants for dinner.',
    tips: ['Buy aquarium tickets online for a timed entry.', 'Weekday mornings are calmest.', 'Water taxis are fun for kids and connect Fort McHenry to the harbor.', 'Check the weather; the harbor is breezy.'],
    days: [
      { label: 'Day 1: Harbor day', steps: [
        T('10:00', 'Start at the [[baltimore-inner-harbor]] with the aquarium while the crowds are small.'),
        T('1:00', 'Lunch with a harbor view, then the [[maryland-science-center]] for hands-on exhibits.'),
        T('4:30', 'Walk the promenade and let kids burn off energy before dinner.'),
      ]},
      { label: 'Day 2: Fort, zoo & play', steps: [
        T('Morning', 'See [[fort-mchenry]], where the Star-Spangled Banner was inspired, then take the short film and walk the walls.'),
        T('Afternoon', 'Choose the [[maryland-zoo]] in Druid Hill Park, or [[port-discovery]] for younger kids.'),
      ]},
    ],
    stops: ['baltimore-inner-harbor', 'maryland-science-center', 'fort-mchenry', 'maryland-zoo', 'port-discovery'],
  },
  {
    id: 'charlottesville', title: 'Charlottesville', icon: '🍎', from: 'About 1 hour 15 min', length: 'One day or a weekend',
    blurb: 'Presidential history, mountaintop orchards and a pedestrian mall in a pretty Piedmont town.',
    base: 'Park downtown for the Mall, but drive to Monticello and the orchards on the mountain road.',
    stay: 'Downtown or near the Rivanna keeps you walkable; the weekend version adds Crozet and Nellysford.',
    tips: ['Reserve Monticello house tours ahead.', 'Orchards are busiest on fall weekends, so go early.', 'The mountain roads are narrow; take it slow.', 'Pair with Shenandoah for a longer trip.'],
    days: [
      { label: 'Day 1: History & apples', steps: [
        T('9:30', 'Tour [[monticello]], Jefferson’s mountaintop home. Reserve the house tour and let kids explore the gardens.'),
        T('12:30', 'Lunch at [[michie-tavern]], then see [[highland]], President Monroe’s home, nearby.'),
        T('3:00', 'Head to [[carter-mountain]] for the view, picking in season and cider donuts.'),
        T('6:00', 'Dinner and an evening stroll on the [[downtown-mall]].'),
      ]},
      { label: 'Day 2: Orchards & mountains', steps: [
        T('Morning', 'Pick fruit at [[chiles-peach]] in Crozet when in season.'),
        T('Afternoon', 'Drive up to [[wintergreen]] for hiking and views, or head to [[shenandoah-np]] via Skyline Drive on the way home.'),
      ]},
    ],
    stops: ['monticello', 'michie-tavern', 'highland', 'carter-mountain', 'downtown-mall', 'chiles-peach', 'wintergreen'],
  },
  {
    id: 'luray-shenandoah', title: 'Luray & Shenandoah', icon: '🦇', from: 'About 2 hours 30 min', length: 'A weekend',
    blurb: 'Caverns, a mountain drive and small-town stops in the Shenandoah Valley.',
    base: 'Use Luray as your base. The caverns, zoo and Skyline Drive entrance are all within a few minutes.',
    stay: 'Cabins and inns around Luray and Shenandoah National Park are popular; book early for October. Families with young kids often like [[jellystone-luray]], a Yogi Bear camp-resort with cabins and campsites.',
    tips: ['Caverns stay cool year-round, so bring a light jacket even in July.', 'Skyline Drive charges a park entrance fee.', 'Fall foliage weekends are crowded; arrive early.', 'Cell service is spotty on the Drive.'],
    days: [
      { label: 'Day 1: Caverns & critters', steps: [
        T('10:00', 'Explore [[luray-caverns]] and its stalactite “Great Stalacpipe Organ”.'),
        T('1:00', 'Lunch in Luray, then visit the [[luray-zoo]] for hands-on animal encounters.'),
        T('4:30', 'Easy sunset stop on Skyline Drive.'),
      ]},
      { label: 'Day 2: The mountain', steps: [
        T('9:00', 'Drive Skyline Drive in [[shenandoah-np]] and choose one easy waterfall or overlook hike.'),
        T('1:00', 'Picnic at an overlook, then head down. If you want more caves, [[skyline-caverns]] is near Front Royal on the way north.'),
      ]},
    ],
    stops: ['luray-caverns', 'luray-zoo', 'shenandoah-np', 'skyline-caverns', 'jellystone-luray'],
  },
  {
    id: 'virginia-beach-norfolk', title: 'Virginia Beach & Norfolk', icon: '🏖️', from: 'About 1 hour 45 min', length: 'A weekend',
    blurb: 'Sand and a boardwalk on the oceanfront, an aquarium, a zoo and a battleship in Norfolk.',
    base: 'Stay on or near the Oceanfront. Norfolk is a 20–30 minute drive away.',
    stay: 'Oceanfront hotels are convenient in summer; shoulder seasons are cheaper and calmer.',
    tips: ['Beach traffic on summer Fridays is brutal; leave early.', 'The aquarium and Nauticus are good rain plans.', 'Bring sunscreen and a pop-up shade.', 'Check the tunnel traffic on I-64.'],
    days: [
      { label: 'Day 1: Beach day', steps: [
        T('Morning', 'Beach time and the [[virginia-beach]] boardwalk. Rent bikes or surreys later.'),
        T('Afternoon', 'The [[virginia-aquarium]] is a great cool-down; visit it midday when the sun is highest.'),
        T('Evening', 'Dinner and an ice cream stroll on the boardwalk.'),
      ]},
      { label: 'Day 2: Norfolk', steps: [
        T('Morning', 'See [[nauticus]] and its battleship, then walk the Norfolk waterfront.'),
        T('Afternoon', 'Pick one: the [[virginia-zoo]], the [[norfolk-botanical]], or the [[chrysler]] museum, which is free.'),
      ]},
      { label: 'Optional: Nature', steps: [
        T('Any time', 'Hike and paddle at [[first-landing]], or bike the quieter dunes at [[back-bay]].'),
      ]},
    ],
    stops: ['virginia-beach', 'virginia-aquarium', 'first-landing', 'back-bay', 'nauticus', 'virginia-zoo', 'norfolk-botanical', 'chrysler'],
  },
  {
    id: 'williamsburg-triangle', title: 'Williamsburg, Jamestown & Yorktown', icon: '🏰', from: 'About 1 hour', length: 'A weekend',
    blurb: 'Three centuries of American history within a short drive, plus a big theme park for balance.',
    base: 'Williamsburg is the base; Jamestown and Yorktown are connected by the Colonial Parkway.',
    stay: 'Hotels in Williamsburg range from budget to resorts; many have pools, which kids love. [[jellystone-williamsburg]] is a Yogi Bear camp-resort alternative with cabins and campsites.',
    tips: ['A Williamsburg ticket often includes multiple days.', 'The Colonial Parkway is a pretty drive but bring snacks.', 'Hot summer afternoons are best spent indoors or at a water park.', 'Check closures for special events.'],
    days: [
      { label: 'Day 1: Colonial life', steps: [
        T('9:30', 'Walk [[colonial-williamsburg]] and catch the trades.'),
        T('1:00', 'Lunch, then cruise the Parkway to [[jamestown]] for the ship replicas.'),
        T('5:00', 'Return for dinner and a lantern tour or evening stroll.'),
      ]},
      { label: 'Day 2: Choose your own', steps: [
        T('All day', 'Thrill-seeking? Go to [[busch-gardens]] or [[water-country]] in summer. Prefer history? Visit [[yorktown]] and the nearby [[vlm]] museum.'),
      ]},
    ],
    stops: ['colonial-williamsburg', 'jamestown', 'busch-gardens', 'water-country', 'yorktown', 'vlm', 'jellystone-williamsburg'],
  },
  {
    id: 'northern-virginia', title: 'Alexandria & Mount Vernon', icon: '⛵', from: 'About 2 hours', length: 'One day or a weekend',
    blurb: 'George Washington’s estate, a waterfront old town and an air-and-space hangar, all just south of DC.',
    base: 'Park in Old Town Alexandria and walk, then drive to Mount Vernon.',
    stay: 'Stay in Alexandria or near Mount Vernon; DC is a short Metro ride from here.',
    tips: ['Mount Vernon sells timed tickets.', 'The air and space hangar is large; check the parking fee.', 'Traffic on I-95 is heavy at rush hour.', 'Old Town is lively on weekends.'],
    days: [
      { label: 'Day 1', steps: [
        T('9:30', 'Tour [[mount-vernon]] and the gardens, then the farm and the museum.'),
        T('1:00', 'Lunch in [[old-town-alexandria]], with boat watching along the waterfront.'),
        T('3:30', 'Head to the [[udvar-hazy]] for planes and the space shuttle Discovery.'),
      ]},
      { label: 'Day 2 (optional)', steps: [
        T('Morning', 'Hike at [[great-falls]], with overlooks of the Potomac, then drive to [[arlington-cemetery]] for a quiet, moving visit.'),
      ]},
    ],
    stops: ['mount-vernon', 'old-town-alexandria', 'udvar-hazy', 'great-falls', 'arlington-cemetery'],
  },
  {
    id: 'fredericksburg', title: 'Fredericksburg', icon: '🏛️', from: 'About 1 hour', length: 'A half day or a day',
    blurb: 'Revolutionary and Civil War history on the way to DC, with a walkable downtown.',
    base: 'Park downtown and walk, then drive to the battlefield and Ferry Farm.',
    stay: 'A day trip works well, or add a night in town.',
    tips: ['The battlefield visitor center has a good movie.', 'Downtown shops and cafes are within a few blocks.', 'Great stop on the way to or from DC.', 'Bring walking shoes.'],
    days: [
      { label: 'A day in Fredericksburg', steps: [
        T('10:00', 'Start at the [[fredericksburg-battlefield]] visitor center and walk the Sunken Road.'),
        T('12:30', 'Lunch and a stroll in [[fredericksburg]] downtown.'),
        T('2:30', 'See [[ferry-farm]], George Washington’s boyhood home, and finish with ice cream.'),
      ]},
    ],
    stops: ['fredericksburg-battlefield', 'fredericksburg', 'ferry-farm'],
  },
  {
    id: 'staunton-lexington', title: 'Staunton, Lexington & Natural Bridge', icon: '🌉', from: 'About 2 hours 30 min', length: 'A weekend',
    blurb: 'Small historic towns, a drive-through safari and a natural arch in the Shenandoah Valley.',
    base: 'Base in Staunton or Lexington. Natural Bridge is about 20 minutes from Lexington.',
    stay: 'Historic inns in Staunton and Lexington are charming; book ahead for fall. [[jellystone-natural-bridge]] is a Yogi Bear camp-resort near Natural Bridge.',
    tips: ['Wear walking shoes.', 'The safari park is best in good weather.', 'Many museums close on Mondays or Tuesdays; check.', 'The Blue Ridge Parkway is close by.'],
    days: [
      { label: 'Day 1: Staunton', steps: [
        T('Morning', 'Explore [[staunton]], a walkable historic downtown with a hilly old section.'),
        T('Afternoon', 'Visit the [[wilson-library]] at the birthplace of President Wilson, or drive the [[blue-ridge-parkway]] viewpoints.'),
      ]},
      { label: 'Day 2: Lexington & Natural Bridge', steps: [
        T('Morning', 'Stroll [[lexington]], then head to [[natural-bridge]].'),
        T('Afternoon', 'Drive through the [[virginia-safari-park]] on the way home.'),
      ]},
    ],
    stops: ['staunton', 'wilson-library', 'blue-ridge-parkway', 'lexington', 'natural-bridge', 'virginia-safari-park', 'jellystone-natural-bridge'],
  },
  {
    id: 'philadelphia', title: 'Philadelphia & Valley Forge', icon: '🔔', from: 'About 4 hours', length: 'A weekend',
    blurb: 'American history, hands-on museums for little kids and a wide-open park.',
    base: 'Stay in or near Center City. Valley Forge is a short drive northwest.',
    stay: 'Hotels near Independence Hall make the first day walkable.',
    tips: ['Reserve timed tickets for Independence Hall.', 'The drive from Richmond can be slow on Fridays.', 'Pack comfy shoes; the Old City is walkable.', 'Cheesesteaks are a rite of passage.'],
    days: [
      { label: 'Day 1: Old City', steps: [
        T('Morning', 'See the main sights of [[philadelphia]], including Independence Hall and the Liberty Bell.'),
        T('Afternoon', 'Take younger kids to [[please-touch]] for hands-on play.'),
      ]},
      { label: 'Day 2: Valley Forge', steps: [
        T('Morning', 'Walk or bike [[valley-forge]], where Washington’s army camped through the winter.'),
        T('Afternoon', 'Drive home, or stop at [[longwood]] for gardens if you are heading south.'),
      ]},
    ],
    stops: ['philadelphia', 'please-touch', 'valley-forge', 'longwood'],
  },
  {
    id: 'gettysburg-hershey', title: 'Gettysburg & Hershey', icon: '🍫', from: 'About 4 hours', length: 'A weekend',
    blurb: 'One of the great Civil War battlefields and a chocolate-themed amusement park, an unusual pairing that works.',
    base: 'Stay near Gettysburg, then take a morning drive to Hershey.',
    stay: 'Gettysburg has many small hotels; Hershey has resorts built around the park.',
    tips: ['Hire a licensed guide or use the audio tour for the battlefield.', 'Hersheypark is a seasonal park; check dates.', 'Buy tickets online.', 'Plan on a full day at Hersheypark.'],
    days: [
      { label: 'Day 1: Gettysburg', steps: [
        T('Morning', 'Start at the visitor center, then drive the [[gettysburg]] auto tour.'),
        T('Afternoon', 'Climb Little Round Top and stroll downtown for lunch and ice cream.'),
      ]},
      { label: 'Day 2: Hershey', steps: [
        T('All day', 'Spend it at [[hersheypark]], with coasters, a kids’ area and chocolate treats.'),
      ]},
    ],
    stops: ['gettysburg', 'hersheypark'],
  },
  {
    id: 'annapolis-st-michaels', title: 'Annapolis & the Chesapeake', icon: '⚓', from: 'About 3 hours', length: 'A weekend',
    blurb: 'A sailing town, Bay beaches and a charming harbor village on the Eastern Shore.',
    base: 'Base in Annapolis and day-trip across the Bay Bridge to St. Michaels.',
    stay: 'A boutique hotel near City Dock is perfect for walking.',
    tips: ['The Bay Bridge can back up on summer Fridays.', 'Seafood is a highlight, with crabs in season.', 'Bring layers for breezy boat rides.', 'Check beach rules at Sandy Point.'],
    days: [
      { label: 'Day 1: Annapolis', steps: [
        T('Morning', 'Walk [[annapolis]], visit the State House and City Dock.'),
        T('Afternoon', 'Head to [[sandy-point]] for a beach afternoon and bay views.'),
      ]},
      { label: 'Day 2: Eastern Shore', steps: [
        T('Morning', 'Cross the Bay Bridge to [[st-michaels]] and explore the harbor.'),
        T('Afternoon', 'Look for fossils at [[calvert-cliffs]] on the way home, or head back via the bridge.'),
      ]},
    ],
    stops: ['annapolis', 'sandy-point', 'st-michaels', 'calvert-cliffs'],
  },
  {
    id: 'outer-banks-guide', title: 'The Outer Banks', icon: '🌊', from: 'About 4 hours', length: 'A weekend or a week',
    blurb: 'Dunes, lighthouses, wild horses and the site of the first flight, strung along a ribbon of barrier islands.',
    base: 'Base in Kill Devil Hills or Nags Head for central access. Corolla and Hatteras are 30–90 minutes in either direction.',
    stay: 'Most families rent a house for a week; hotels work for shorter visits.',
    tips: ['Summer is crowded and pricey; shoulder season is lovely.', 'Check ferry schedules to Ocracoke.', 'Bring sunscreen and sand toys.', 'Keep a safe distance from wild horses.'],
    days: [
      { label: 'Day 1: First flight & dunes', steps: [
        T('Morning', 'Visit the [[wright-brothers]] memorial, then climb [[jockeys-ridge]] for sandboarding or kite flying.'),
        T('Evening', 'Sunset on the dunes.'),
      ]},
      { label: 'Day 2: Lighthouses & wildlife', steps: [
        T('Morning', 'Drive south to [[cape-hatteras]] and climb the lighthouse in season.'),
        T('Afternoon', 'Visit the [[nc-aquarium-ri]] on Roanoke Island if the weather turns.'),
      ]},
      { label: 'Day 3: North', steps: [
        T('Morning', 'See the wild horses of [[corolla]] on a guided tour.'),
        T('Afternoon', 'Beach time, or take the ferry to [[ocracoke]] on another day.'),
      ]},
    ],
    stops: ['wright-brothers', 'jockeys-ridge', 'cape-hatteras', 'nc-aquarium-ri', 'corolla', 'ocracoke'],
  },
  {
    id: 'harpers-ferry-berkeley', title: 'Harpers Ferry & Berkeley Springs', icon: '🚂', from: 'About 3 hours', length: 'A weekend',
    blurb: 'A hillside historic town at the meeting of two rivers, plus a relaxed spa town and a quiet battlefield nearby.',
    base: 'Stay in Harpers Ferry or Shepherdstown; Berkeley Springs is about 45 minutes away.',
    stay: 'Small inns and cabins are common; book early for fall.',
    tips: ['Park at the visitor center and take the shuttle.', 'The lower town has steep streets.', 'River tubing and rafting are popular in summer.', 'Combine with Antietam in Maryland.'],
    days: [
      { label: 'Day 1: Harpers Ferry', steps: [
        T('Morning', 'See [[harpers-ferry]], its museums and the Appalachian Trail overlook.'),
        T('Afternoon', 'Drive to [[antietam]] for the visitor center and a driving tour.'),
      ]},
      { label: 'Day 2: Berkeley Springs', steps: [
        T('Morning', 'Stroll [[berkeley-springs]] and its historic bathhouse.'),
        T('Afternoon', 'Head home down the Shenandoah Valley on I-81, with a late lunch along the way.'),
      ]},
    ],
    stops: ['harpers-ferry', 'antietam', 'berkeley-springs'],
  },
  {
    id: 'smokies-guide', title: 'Smoky Mountains', icon: '⛰️', from: 'About 6.5–7 hours', length: 'A long weekend',
    blurb: 'A national park full of waterfalls and wildlife, with the mountain-themed Dollywood next door.',
    base: 'Stay in Gatlinburg or Pigeon Forge. Cades Cove is a short drive from either.',
    stay: 'Cabins are popular for families; book early for summer and fall.',
    tips: ['Leave early for the drive; it is a long haul.', 'Traffic in Gatlinburg can crawl on weekends.', 'Cades Cove loop can take hours; start early.', 'Dollywood has seasonal events.'],
    days: [
      { label: 'Day 1: The park', steps: [
        T('Morning', 'Enter [[smokies]] and pick a short waterfall hike.'),
        T('Afternoon', 'Drive the Cades Cove loop for deer and old cabins.'),
      ]},
      { label: 'Day 2: Dollywood', steps: [
        T('All day', 'Spend it at [[dollywood]] with rides, shows and crafts.'),
      ]},
      { label: 'Day 3', steps: [
        T('Morning', 'One more park hike before the long drive home, or stop at [[chattanooga]] on the way.'),
      ]},
    ],
    stops: ['smokies', 'dollywood', 'chattanooga'],
  },
  {
    id: 'ski-weekends', title: 'Skiing from Richmond', icon: '⛷️', from: 'About 1 hour 45 min to 4 hours', length: 'A weekend',
    blurb: 'From the closest slopes at Wintergreen to the snowiest mountain in the region at Snowshoe, plan a first ski day or a full ski weekend.',
    base: 'Wintergreen, Massanutten and Bryce are day-trip distance; Snowshoe and Homestead are best as overnight trips.',
    stay: 'Slopeside lodging at Wintergreen and Snowshoe saves time, and condos with kitchens keep costs down.',
    tips: ['Book lessons and rentals early for weekends and holidays.', 'Dress in layers and wear waterproof gloves.', 'Check snow conditions before you drive.', 'Weekdays are quieter and cheaper.'],
    days: [
      { label: 'Closest: a day at Wintergreen', steps: [
        T('Morning', 'Drive to [[wintergreen]], rent gear and start with a lesson.'),
        T('Afternoon', 'Ski the easier slopes, then try tubing before heading home.'),
      ]},
      { label: 'Shenandoah Valley option', steps: [
        T('Day', 'Go to [[massanutten-ski]] for slopes and tubing, or [[bryce-resort]] for a gentler first day.'),
      ]},
      { label: 'Big ski weekend', steps: [
        T('Day 1', 'Drive to [[snowshoe]] in West Virginia and ski the afternoon.'),
        T('Day 2', 'Ski all day, then tube or relax in the village. For a cozy resort weekend, [[homestead-ski]] is another option.'),
      ]},
    ],
    stops: ['wintergreen', 'massanutten-ski', 'bryce-resort', 'homestead-ski', 'snowshoe'],
  },
];
