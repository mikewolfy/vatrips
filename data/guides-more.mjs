// More destination guides, plus extra "options" for the original guides.
// An option is an alternative way to spend the time: { label, blurb, steps: [[when, text], ...] }.
const T = (when, text) => [when, text];

export const OPTIONS = {
  'annapolis-st-michaels': [
    { label: 'Option: Bay beach day', blurb: 'Keep it simple and sandy.', steps: [
      T('Day', 'Spend the day at [[sandy-point]], with a short walk into [[annapolis]] for dinner.'),
    ]},
    { label: 'Option: Fossil hunt', blurb: 'For kids who love digging.', steps: [
      T('Day', 'Hunt for fossils at [[calvert-cliffs]], then drive up to [[annapolis]].'),
    ]},
  ],
  fredericksburg: [
    { label: 'Option: History-heavy', blurb: 'Revolution and Civil War together.', steps: [
      T('Morning', 'The [[fredericksburg-battlefield]] visitor center and Sunken Road.'),
      T('Afternoon', '[[ferry-farm]], then [[stratford-hall]] on the way home if you have time.'),
    ]},
    { label: 'Option: Make it a weekend', blurb: 'Add a lake and a house.', steps: [
      T('Day 2', 'Swim and boat at [[lake-anna]] or visit [[westmoreland]] state park.'),
    ]},
  ],
  'gettysburg-hershey': [
    { label: 'Option: Gettysburg only', blurb: 'A history-first weekend.', steps: [
      T('Day 1', 'The auto tour and visitor center at [[gettysburg]].'),
      T('Day 2', 'Walk the battlefield on foot, then stop at [[antietam]] on the way south if you want a second battlefield.'),
    ]},
    { label: 'Option: Thrills only', blurb: 'Skip the history.', steps: [
      T('Day', 'Two days at [[hersheypark]]; stay at a nearby hotel.'),
    ]},
  ],
  'harpers-ferry-berkeley': [
    { label: 'Option: Easy day trip', blurb: 'Just the town.', steps: [
      T('Day', 'See [[harpers-ferry]] only, and take the shuttle bus from the visitor center.'),
    ]},
    { label: 'Option: Mountain weekend', blurb: 'Add a waterfall.', steps: [
      T('Day', 'Visit [[blackwater-falls]], and finish at [[berkeley-springs]].'),
    ]},
  ],
  'outer-banks-guide': [
    { label: 'Option: Weekend only', blurb: 'The highlights in two days.', steps: [
      T('Day 1', '[[wright-brothers]] and [[jockeys-ridge]].'),
      T('Day 2', '[[cape-hatteras]] lighthouse, then home.'),
    ]},
    { label: 'Option: Rainy-day plan', blurb: 'Indoor fallbacks.', steps: [
      T('Day', 'The [[nc-aquarium-ri]] on Roanoke Island and the visitor centers.'),
    ]},
    { label: 'Option: Ferry adventure', blurb: 'Island hopping.', steps: [
      T('Day', 'Take the ferry to [[ocracoke]] for a beach day and ice cream.'),
    ]},
  ],
  philadelphia: [
    { label: 'Option: Little kids', blurb: 'Fewer sights, more play.', steps: [
      T('Day', '[[please-touch]] in the morning, then a walk through Old City.'),
    ]},
    { label: 'Option: Gardens & history', blurb: 'A calmer weekend.', steps: [
      T('Day 1', 'Old City in [[philadelphia]].'),
      T('Day 2', '[[longwood]] and [[valley-forge]].'),
    ]},
  ],
  'smokies-guide': [
    { label: 'Option: Park-only', blurb: 'Skip the theme park.', steps: [
      T('Day 1', 'Waterfall hikes in [[smokies]].'),
      T('Day 2', 'Cades Cove loop and a creek picnic.'),
    ]},
    { label: 'Option: Dollywood-heavy', blurb: 'Two park days.', steps: [
      T('Day 1', '[[dollywood]] rides and shows.'),
      T('Day 2', 'A second day at the park, or [[smokies]] in the afternoon.'),
    ]},
  ],
  'staunton-lexington': [
    { label: 'Option: Outdoorsy', blurb: 'Trails and views.', steps: [
      T('Day', 'Hike at [[natural-chimneys]] and the [[blue-ridge-parkway]].'),
    ]},
    { label: 'Option: One town only', blurb: 'A relaxed day.', steps: [
      T('Day', 'Spend the whole day in [[lexington]]; skip the rest.'),
    ]},
  ],
  'washington-dc': [
    { label: 'Option: A rainy-day DC', blurb: 'Almost everything here is indoors.', steps: [
      T('Morning', 'The [[building-museum]] has a big indoor play space, then a Smithsonian museum on the [[dc-mall]].'),
      T('Afternoon', 'Warm up in the [[us-botanic]] conservatory, or take older kids to the [[spy-museum]].'),
    ]},
    { label: 'Option: With toddlers', blurb: 'Short blocks, lots of space to move.', steps: [
      T('Morning', 'The [[national-zoo]] is free and stroller friendly. Go early and see the pandas and big cats first.'),
      T('Afternoon', 'Let little ones run on the grass of the [[dc-mall]] and pick one museum.'),
    ]},
    { label: 'Option: Smithsonian favorites', blurb: 'Two big museums and some outdoor time.', steps: [
      T('Morning', 'The [[nmnh]] for dinosaurs and the Hope Diamond, then the [[nasm]] for planes and rockets.'),
      T('Afternoon', 'Walk Georgetown’s waterfront and the canal path in [[georgetown]].'),
    ]},
    { label: 'Option: Cherry blossoms', blurb: 'Late March to early April, depending on the bloom.', steps: [
      T('Early', 'See the [[cherry-blossoms]] along the Tidal Basin before the crowds.'),
      T('Later', 'Add the [[monuments-night]] after dinner for a quieter second look.'),
    ]},
  ],
  baltimore: [
    { label: 'Option: Rainy day', blurb: 'Two indoor anchors close together.', steps: [
      T('Morning', 'The [[maryland-science-center]], then the aquarium at the [[baltimore-inner-harbor]].'),
      T('Afternoon', '[[port-discovery]] for little ones.'),
    ]},
    { label: 'Option: History day', blurb: 'For kids who like forts and flags.', steps: [
      T('Morning', 'See [[fort-mchenry]] and watch the film.'),
      T('Afternoon', 'Walk the harbor and take a water taxi.'),
    ]},
  ],
  charlottesville: [
    { label: 'Option: Fall apple weekend', blurb: 'Orchards at their best.', steps: [
      T('Day 1', 'Pick apples at [[carter-mountain]], then see [[michie-tavern]].'),
      T('Day 2', 'The [[downtown-mall]] for lunch, then [[chiles-peach]] if peaches or apples are in season.'),
    ]},
    { label: 'Option: History buff', blurb: 'Two presidents in one day.', steps: [
      T('Morning', '[[monticello]] for Jefferson.'),
      T('Afternoon', '[[highland]] for Monroe, then the [[downtown-mall]].'),
    ]},
  ],
  'luray-shenandoah': [
    { label: 'Option: Camp-resort weekend', blurb: 'Stay somewhere designed for kids.', steps: [
      T('Day 1', 'Check in at [[jellystone-luray]], then spend the afternoon on the park’s activities.'),
      T('Day 2', 'Visit [[luray-caverns]] in the morning and [[shenandoah-np]] in the afternoon.'),
    ]},
    { label: 'Option: Cave comparison', blurb: 'For kids who love caves.', steps: [
      T('Day 1', '[[luray-caverns]], then [[shenandoah-caverns]] to compare formations.'),
      T('Day 2', '[[skyline-caverns]] near Front Royal, then [[dinosaur-land]] for a silly roadside stop.'),
    ]},
  ],
  'virginia-beach-norfolk': [
    { label: 'Option: Rainy beach weekend', blurb: 'Plan around the weather.', steps: [
      T('Day 1', 'The [[virginia-aquarium]] and then [[nauticus]] if it stays wet.'),
      T('Day 2', 'The [[chrysler]] museum, which is free, then the [[virginia-zoo]] if it clears.'),
    ]},
    { label: 'Option: Nature-first', blurb: 'Fewer crowds, more trees.', steps: [
      T('Day 1', 'Hike and bike [[first-landing]].'),
      T('Day 2', 'Visit [[back-bay]] and the quieter beaches, then the [[virginia-beach]] boardwalk at sunset.'),
    ]},
  ],
  'williamsburg-triangle': [
    { label: 'Option: Camp-resort weekend', blurb: 'A cabin base instead of a hotel.', steps: [
      T('Day 1', 'Stay at [[jellystone-williamsburg]] and spend the evening at the park.'),
      T('Day 2', 'A morning in [[colonial-williamsburg]], then [[jamestown]] in the afternoon.'),
    ]},
    { label: 'Option: Toddler-friendly', blurb: 'Shorter stops.', steps: [
      T('Morning', 'Walk the streets of [[colonial-williamsburg]] and visit the animals and gardens.'),
      T('Afternoon', 'The ship replicas at [[jamestown]], then early dinner.'),
    ]},
    { label: 'Option: Rainy day', blurb: 'Indoor-heavy plan.', steps: [
      T('Morning', 'The [[vlm]] in Newport News has a lot of indoor exhibits.'),
      T('Afternoon', 'The [[mariners]] museum and its USS Monitor center.'),
    ]},
  ],
  'northern-virginia': [
    { label: 'Option: Planes & trains', blurb: 'For kids who love vehicles.', steps: [
      T('Morning', 'The [[udvar-hazy]] hangar for planes and the space shuttle.'),
      T('Afternoon', 'Visit the [[manassas]] battlefield or stroll [[old-town-alexandria]].'),
    ]},
    { label: 'Option: Military history', blurb: 'A serious but meaningful day.', steps: [
      T('Morning', '[[arlington-cemetery]] for the changing of the guard.'),
      T('Afternoon', 'The [[marine-museum]] at Quantico, which is free.'),
    ]},
  ],
  'ski-weekends': [
    { label: 'Option: First-timers', blurb: 'The gentlest way to start.', steps: [
      T('Day', 'Go to [[bryce-resort]] on a weekday with a lesson and rentals; the slopes are short and uncrowded.'),
    ]},
    { label: 'Option: No skis', blurb: 'Snow without the gear.', steps: [
      T('Day', 'Do the tubing at [[massanutten-ski]] and warm up in the indoor water park nearby.'),
    ]},
  ],
};

export const MORE_GUIDES = [
  {
    id: 'richmond-days', title: 'Richmond: Rainy, Free & Toddler Days', icon: '🏙️', from: 'In town', length: 'Several single days',
    blurb: 'A menu of in-town days for any weather, budget or age, using places inside Richmond.',
    base: 'Everything here is within about 20 minutes of downtown, so you can mix and match without a hotel.',
    stay: 'Staying in town? Hotels downtown and in the West End put you close to everything here.',
    tips: ['Check hours before you go; many museums are closed Mondays.', 'Mix one indoor and one outdoor stop in a day.', 'Free options are marked on each place’s page.', 'Pack a picnic; many of these places have grassy areas.'],
    days: [
      { label: 'Classic day', steps: [
        T('Morning', '[[maymont]] for the farm, nature center and gardens.'),
        T('Afternoon', 'The [[smv]] science museum, then ice cream in [[carytown]].'),
      ]},
    ],
    options: [
      { label: 'Rainy day', blurb: 'All indoors.', steps: [
        T('Morning', 'The [[smv]] or the [[cmor]], depending on your kids’ ages.'),
        T('Afternoon', 'The free [[vmfa]], or a movie at the [[byrd]].'),
      ]},
      { label: 'Free day', blurb: 'Zero admission.', steps: [
        T('Morning', 'Hike and rock-hop at [[belleisle]].'),
        T('Afternoon', 'The [[vmfa]] and then [[carytown]].'),
        T('Evening', 'A free summer concert at [[dogwood-dell]] if it is in season.'),
      ]},
      { label: 'Toddler day', blurb: 'Short, easy stops.', steps: [
        T('Morning', 'The children’s farm and gardens at [[maymont]].'),
        T('Afternoon', 'The [[cmor]] in the Museum District, then an early dinner.'),
      ]},
      { label: 'History day', blurb: 'For school-age kids.', steps: [
        T('Morning', 'See the [[capitol]] and walk [[church-hill]].'),
        T('Afternoon', 'Visit the [[vmhc]] or the [[bhmcv]] and finish at the [[canal-walk]].'),
      ]},
    ],
    stops: ['maymont', 'smv', 'cmor', 'vmfa', 'belleisle', 'carytown', 'capitol', 'church-hill', 'canal-walk'],
  },
  {
    id: 'richmond-day-trips', title: 'Within an Hour of Richmond', icon: '🚗', from: '20–60 minutes', length: 'Half or full days',
    blurb: 'Parks, plantations and a theme park, all an easy day trip without a long drive.',
    base: 'Drive out and back the same day. Most of these have free parking.',
    stay: 'No hotel needed; everything is a day trip from home.',
    tips: ['Leave by 9 a.m. to beat traffic and heat.', 'Pack a cooler for picnics.', 'Check seasonal hours for the farms and plantations.', 'The Capital Trail is great for bikes.'],
    days: [
      { label: 'Theme park day', steps: [
        T('All day', 'Spend it at [[kings-dominion]], north of Richmond.'),
      ]},
    ],
    options: [
      { label: 'History options', blurb: 'River and battlefield history.', steps: [
        T('Morning', 'Visit [[petersburg-battlefield]] and [[pamplin]].'),
        T('Afternoon', 'Or head to [[henricus]] for living history on the James River.'),
      ]},
      { label: 'Plantation road trip', blurb: 'Great houses on the James River.', steps: [
        T('Morning', 'Tour [[shirley-plantation]].'),
        T('Afternoon', 'See [[berkeley]] nearby.'),
      ]},
      { label: 'Outdoors & farms', blurb: 'Fresh air and fruit.', steps: [
        T('Morning', 'Walk or paddle at [[pocahontas-sp]] or [[dutch-gap]].'),
        T('Afternoon', 'Pick berries at [[chesterfield-berry-farm]] in season, or visit the [[metro-zoo]].'),
      ]},
    ],
    stops: ['kings-dominion', 'petersburg-battlefield', 'pamplin', 'henricus', 'shirley-plantation', 'berkeley', 'pocahontas-sp', 'dutch-gap', 'chesterfield-berry-farm', 'metro-zoo'],
  },
  {
    id: 'jellystone-weekends', title: 'Jellystone Camp-Resort Weekends', icon: '🐻', from: '55 min to 2 hr 50 min', length: 'A weekend',
    blurb: 'Three Yogi Bear camp-resorts in Virginia, each with day trips to match.',
    base: 'Book a cabin or campsite, then split your time between the park and nearby attractions.',
    stay: 'Cabins are the easy option with young kids. Campsites cost less if you have a tent or RV.',
    tips: ['Book early for summer and holiday weekends.', 'Check which activities are open in your season.', 'Bring groceries; cooking at the park saves money.', 'Ask about themed weekends.'],
    days: [
      { label: 'Closest: Williamsburg', steps: [
        T('Day 1', 'Check in at [[jellystone-williamsburg]], and settle into the park.'),
        T('Day 2', 'A morning at [[colonial-williamsburg]] and the afternoon at [[jamestown]].'),
      ]},
    ],
    options: [
      { label: 'Luray option', blurb: 'Caves and mountains.', steps: [
        T('Day 1', 'Stay at [[jellystone-luray]].'),
        T('Day 2', '[[luray-caverns]] and the [[luray-zoo]], then Skyline Drive in [[shenandoah-np]].'),
      ]},
      { label: 'Natural Bridge option', blurb: 'River and safari.', steps: [
        T('Day 1', 'Stay at [[jellystone-natural-bridge]].'),
        T('Day 2', 'Visit [[natural-bridge]] and drive through the [[virginia-safari-park]].'),
      ]},
    ],
    stops: ['jellystone-williamsburg', 'jellystone-luray', 'jellystone-natural-bridge'],
  },
  {
    id: 'hampton-newport-news', title: 'Hampton & Newport News', icon: '🚀', from: 'About 1 hour 15 min', length: 'One or two days',
    blurb: 'Space, ships and a fort, all within a few miles on the Peninsula.',
    base: 'Hampton and Newport News are close together, so you can base in either.',
    stay: 'Hotels near the waterfront or at Fort Monroe are easy.',
    tips: ['The science center has a planetarium; check show times.', 'Fort Monroe has a free museum and a beach.', 'Many Peninsula sites are lower-cost than Williamsburg.', 'Combine with Yorktown on the way home.'],
    days: [
      { label: 'Day 1: Space & science', steps: [
        T('Morning', 'The [[vasc]] has hands-on science and a planetarium.'),
        T('Afternoon', 'Stroll [[fort-monroe]] and the beach.'),
      ]},
    ],
    options: [
      { label: 'Maritime history', blurb: 'For ship-obsessed kids.', steps: [
        T('Morning', 'The [[mariners]] museum and its Civil War ironclad exhibits.'),
        T('Afternoon', 'Visit the [[vlm]] for local wildlife, aquariums and a planetarium.'),
      ]},
      { label: 'Outdoors', blurb: 'A nature-heavy day.', steps: [
        T('Morning', 'Walk the trails at [[newport-news-park]].'),
        T('Afternoon', 'Finish at [[yorktown]] on the way home.'),
      ]},
    ],
    stops: ['vasc', 'fort-monroe', 'mariners', 'vlm', 'newport-news-park', 'yorktown'],
  },
  {
    id: 'roanoke-blue-ridge', title: 'Roanoke & the Blue Ridge', icon: '⭐', from: 'About 3 hours', length: 'A weekend',
    blurb: 'A mid-sized city with a mountain-top star, plus parkway drives, lake days and mountain hikes.',
    base: 'Base in Roanoke for restaurants and the city, or at a lakeside rental for outdoors.',
    stay: 'Downtown Roanoke hotels are walkable; Smith Mountain Lake has rentals for a lake weekend.',
    tips: ['Check the Parkway for closures in winter.', 'Mountain weather changes fast, so bring layers.', 'Book lake rentals early for summer.', 'Hikes can be steep; pick by your kids’ ages.'],
    days: [
      { label: 'Day 1: Roanoke', steps: [
        T('Morning', 'Explore [[roanoke]] and its downtown and museums.'),
        T('Afternoon', 'Drive the [[blue-ridge-parkway]] for overlooks.'),
      ]},
    ],
    options: [
      { label: 'Hiking weekend', blurb: 'For families who like trails.', steps: [
        T('Day 1', 'Easy trails and a lake at [[peaks-of-otter]].'),
        T('Day 2', 'Hike to [[mcafee-knob]] if older kids are up for it; it is a long, steep hike.'),
      ]},
      { label: 'Lake weekend', blurb: 'Water-focused.', steps: [
        T('Day 1', 'Swim and boat at [[smith-mountain-lake]].'),
        T('Day 2', 'Visit [[booker-t-washington]] for a short history stop on the way home.'),
      ]},
      { label: 'History stop', blurb: 'A quiet, meaningful visit.', steps: [
        T('Any', 'The [[dday-memorial]] in Bedford honors the town’s WWII losses.'),
      ]},
    ],
    stops: ['roanoke', 'blue-ridge-parkway', 'peaks-of-otter', 'mcafee-knob', 'smith-mountain-lake', 'booker-t-washington', 'dday-memorial'],
  },
  {
    id: 'eastern-shore-beaches', title: 'Chincoteague & the Delmarva Beaches', icon: '🐴', from: 'About 3.5–4 hours', length: 'A weekend',
    blurb: 'Wild ponies, wide beaches and boardwalk fun on the Delmarva Peninsula.',
    base: 'Chincoteague Island is a quiet base; Ocean City and Rehoboth are livelier.',
    stay: 'Rental houses and small hotels fill early in summer; shoulder season is calmer.',
    tips: ['Summer weekends are crowded, so go midweek if you can.', 'Bring bug spray for the marshes.', 'Pony Swim week in July is a big event.', 'Check parking rules at the beaches.'],
    days: [
      { label: 'Chincoteague weekend', steps: [
        T('Day 1', 'Visit [[chincoteague-va]] and look for wild ponies.'),
        T('Day 2', 'Cross into [[assateague-md]] for more beach time.'),
      ]},
    ],
    options: [
      { label: 'Boardwalk option', blurb: 'Rides, fries and ice cream.', steps: [
        T('Day 1', 'Spend the day in [[ocean-city]] on the boardwalk and beach.'),
        T('Day 2', 'Visit [[assateague-md]] for a quiet morning on the sand.'),
      ]},
      { label: 'Delaware beaches', blurb: 'A calmer coastline.', steps: [
        T('Day 1', 'Walk the boardwalk and beach in [[rehoboth]].'),
        T('Day 2', 'Hike and bike at [[cape-henlopen]].'),
      ]},
    ],
    stops: ['chincoteague-va', 'assateague-md', 'ocean-city', 'rehoboth', 'cape-henlopen'],
  },
  {
    id: 'raleigh-durham', title: 'Raleigh, Durham & the NC Zoo', icon: '🦒', from: 'About 2.5–3.5 hours', length: 'A weekend',
    blurb: 'Great free science museums, a kids’ museum and a huge walk-through zoo in North Carolina’s Triangle.',
    base: 'Raleigh and Durham are close together; the zoo is about an hour southwest in Asheboro.',
    stay: 'Hotels in downtown Raleigh are walkable to the museums.',
    tips: ['Weekday mornings are best for museums.', 'The zoo is huge; wear comfortable shoes and use the tram.', 'Check for free general admission at the natural sciences museum.', 'Hot summers favor indoor plans.'],
    days: [
      { label: 'Day 1: Raleigh', steps: [
        T('Morning', 'The [[raleigh-natural-sciences]] museum.'),
        T('Afternoon', '[[marbles]] for hands-on play.'),
      ]},
    ],
    options: [
      { label: 'Zoo weekend', blurb: 'A full day with animals.', steps: [
        T('Day 1', 'Drive to the [[nc-zoo]] and spend the whole day.'),
        T('Day 2', 'The [[museum-life-science]] in Durham on the way back.'),
      ]},
      { label: 'Museum weekend', blurb: 'Indoor-heavy.', steps: [
        T('Day 1', '[[raleigh-natural-sciences]] and [[marbles]].'),
        T('Day 2', '[[museum-life-science]] in Durham.'),
      ]},
    ],
    stops: ['raleigh-natural-sciences', 'marbles', 'museum-life-science', 'nc-zoo'],
  },
  {
    id: 'charlotte-asheville', title: 'Charlotte to Asheville', icon: '🎢', from: 'About 4–5.5 hours', length: 'A long weekend',
    blurb: 'Thrills in Charlotte and mountains and a mansion in western North Carolina.',
    base: 'Base in Charlotte for the park and rafting; move to the mountains for Asheville.',
    stay: 'Charlotte has hotels near the parks; Asheville has inns and cabins.',
    tips: ['It is a long drive, so make it a three-day weekend.', 'Check ticket deals for Carowinds.', 'Biltmore sells timed tickets.', 'Mountain roads can be slow and winding.'],
    days: [
      { label: 'Day 1: Charlotte', steps: [
        T('All day', 'Spend it at [[carowinds]].'),
      ]},
      { label: 'Day 2: Asheville', steps: [
        T('All day', 'Tour [[biltmore]] and its gardens.'),
      ]},
    ],
    options: [
      { label: 'Adventure option', blurb: 'For active families.', steps: [
        T('Day 1', 'Raft or zip at the [[whitewater-center]].'),
        T('Day 2', 'Drive to [[grandfather-mountain]] for the swinging bridge.'),
      ]},
      { label: 'Racing option', blurb: 'For car-obsessed kids.', steps: [
        T('Day 1', 'The [[nascar-hall]] in uptown Charlotte.'),
        T('Day 2', '[[carowinds]] or the [[whitewater-center]].'),
      ]},
      { label: 'Mountain option', blurb: 'Gentle scenery.', steps: [
        T('Day 1', '[[biltmore]].'),
        T('Day 2', '[[grandfather-mountain]] and the Parkway, or [[chimney-rock]] on the way home.'),
      ]},
    ],
    stops: ['carowinds', 'whitewater-center', 'biltmore', 'grandfather-mountain'],
  },
  {
    id: 'wilmington-coast', title: 'Wilmington & Carolina Beach', icon: '⚓', from: 'About 4 hours', length: 'A weekend',
    blurb: 'A WWII battleship and a classic boardwalk beach on North Carolina’s southern coast.',
    base: 'Base in Wilmington or Carolina Beach; they are about 20 minutes apart.',
    stay: 'Beach rentals at Carolina Beach are popular for families.',
    tips: ['Midweek is calmer than weekends.', 'Many steep ladders on the battleship, so strollers will not work.', 'Bring beach gear.', 'Check hurricane season dates for late summer.'],
    days: [
      { label: 'Day 1', steps: [
        T('Morning', 'Tour the [[battleship-nc]].'),
        T('Afternoon', 'Beach time and boardwalk rides at [[carolina-beach]].'),
      ]},
    ],
    options: [
      { label: 'Outer Banks alternative', blurb: 'A longer, wilder coast.', steps: [
        T('Any', 'For a bigger trip, see the [[outer-banks]] guide.'),
      ]},
    ],
    stops: ['battleship-nc', 'carolina-beach'],
  },
  {
    id: 'nyc-weekend', title: 'New York City', icon: '🌆', from: 'About 5.5–6 hours', length: 'A weekend',
    blurb: 'A big-city bucket-list weekend. Take the train, ride the subway and keep days short.',
    base: 'Take Amtrak from Richmond, or drive and park at your hotel.',
    stay: 'Stay near a subway line; Midtown and the Upper West Side are convenient for kids.',
    tips: ['The train is simpler than driving and parking.', 'Reserve Statue of Liberty ferry tickets in advance.', 'Plan one big thing per day.', 'Bring a stroller or carrier for little legs.'],
    days: [
      { label: 'Day 1: Classics', steps: [
        T('Morning', 'See the big sights of [[nyc]], such as the Statue of Liberty ferry.'),
        T('Afternoon', 'Walk the Brooklyn Bridge or visit Central Park.'),
      ]},
      { label: 'Day 2: Museums', steps: [
        T('Morning', 'The American Museum of Natural History is a kid favorite in [[nyc]].'),
        T('Afternoon', 'Times Square and, if you can, a Broadway show.'),
      ]},
    ],
    options: [
      { label: 'Rainy-day NYC', blurb: 'Indoor options.', steps: [
        T('Day', 'Museums and a show in [[nyc]]; pick the Natural History museum or the Intrepid.'),
      ]},
    ],
    stops: ['nyc'],
  },
  {
    id: 'orlando-space-coast', title: 'Orlando & the Space Coast', icon: '🏰', from: 'About 10–11 hours (many fly)', length: '5–7 days',
    blurb: 'Theme parks, a rocket center and an old Spanish city on the way home.',
    base: 'Most families fly into Orlando and rent a car, or split the drive in two days.',
    stay: 'Resort hotels near the parks have shuttles; vacation homes work for larger groups.',
    tips: ['Book park tickets and reservations well ahead.', 'Use mornings for the parks and midday for pool breaks.', 'Summer is hot and rainy in the afternoon.', 'Plan a rest day in the middle.'],
    days: [
      { label: 'Days 1–3: Disney', steps: [
        T('All day', 'Spend each day in a different park at [[disney-world]].'),
      ]},
      { label: 'Day 4: Space', steps: [
        T('All day', 'Visit the [[kennedy-space-center]], about an hour from Orlando.'),
      ]},
    ],
    options: [
      { label: 'Universal-focused', blurb: 'Swap in thrills.', steps: [
        T('Days 1–3', 'Spend them at [[universal-orlando]] with Harry Potter and thrill rides.'),
        T('Day 4', 'Space day at [[kennedy-space-center]].'),
      ]},
      { label: 'Drive-home stop', blurb: 'Break up the trip north.', steps: [
        T('Last day', 'Stop in [[st-augustine]] on the way home.'),
      ]},
    ],
    stops: ['disney-world', 'universal-orlando', 'kennedy-space-center', 'st-augustine'],
  },
  {
    id: 'carolina-coast', title: 'Myrtle Beach to Savannah', icon: '🌴', from: 'About 5–7.5 hours', length: 'A long weekend or a week',
    blurb: 'Beach-and-boardwalk fun plus two of the South’s prettiest historic cities.',
    base: 'Make Myrtle Beach your first stop and head south to Charleston and Savannah.',
    stay: 'Beach condos at Myrtle; small inns in Charleston and Savannah.',
    tips: ['Summer is hot and crowded, so spring and fall are lovely.', 'Book Fort Sumter ferry tickets ahead.', 'Plan lots of walking in the historic districts.', 'Leave early for driving days.'],
    days: [
      { label: 'Beach days', steps: [
        T('Day 1–2', 'Beach, boardwalk and mini-golf in [[myrtle-beach]].'),
      ]},
      { label: 'Historic cities', steps: [
        T('Day 3', 'Walk [[charleston]]: the waterfront, the market and a ferry to Fort Sumter.'),
        T('Day 4', 'Stroll the squares of [[savannah]] and take a trolley tour.'),
      ]},
    ],
    options: [
      { label: 'Charleston only', blurb: 'A shorter drive.', steps: [
        T('Weekend', 'Do a long weekend in [[charleston]] and skip Savannah.'),
      ]},
      { label: 'Add Atlanta', blurb: 'If you are going further.', steps: [
        T('Optional', 'Finish at the [[atlanta-aquarium]].'),
      ]},
    ],
    stops: ['myrtle-beach', 'charleston', 'savannah', 'atlanta-aquarium'],
  },
];
