// Sample plans. Use [[place-id]] to link to a place card.
export const ITINERARIES = [
  {
    id: 'richmond-saturday', title: 'A Perfect Richmond Saturday', length: 'One day', drive: 'No driving', icon: '☀️',
    blurb: 'A relaxed in-town day that mixes gardens, a picnic and something cool to look at.',
    days: [{ label: '', steps: [
      ['9:30', 'Start at [[maymont]] while it is quiet: the Children’s Farm and the Nature Center first, then the Japanese Garden.'],
      ['12:00', 'Lunch and a browse in [[carytown]]. Grab ice cream for the walk back.'],
      ['2:00', 'Pick your afternoon: the [[smv]] if it is hot or wet, or [[belleisle]] if it is dry.'],
      ['5:30', 'Sunset on the river at Brown’s Island, or a Saturday-evening movie at the [[byrd]].'],
    ]}],
  },
  {
    id: 'free-richmond', title: 'A Free Richmond Weekend', length: 'Two days', drive: 'No driving', icon: '🎟️',
    blurb: 'Nearly everything here is free or has a free option, so the budget goes to ice cream.',
    days: [
      { label: 'Saturday', steps: [
        ['Morning', 'Morning walk at [[belleisle]], with a rock-hopping stop and a picnic.'],
        ['Afternoon', 'Free admission at the [[vmfa]], then the sculpture garden.'],
        ['Evening', 'Stroll [[carytown]].'],
      ]},
      { label: 'Sunday', steps: [
        ['Morning', 'Grounds at [[maymont]]. Bring a picnic.'],
        ['Afternoon', 'Ranger programs at [[rnbp]] and a Junior Ranger badge.'],
        ['Evening', 'Capital Square at the [[capitol]] for a free tour, then a ride on the [[capital-trail]].'],
      ]},
    ],
  },
  {
    id: 'williamsburg-weekend', title: 'The Williamsburg Weekend', length: 'Two days', drive: '~1 hour', icon: '🏰',
    blurb: 'The classic Virginia family trip. Take it slow, and choose history or thrills.',
    days: [
      { label: 'Day 1: History', steps: [
        ['Morning', 'Walk the streets of [[colonial-williamsburg]], and catch a trades demonstration.'],
        ['Afternoon', 'Drive the Colonial Parkway to [[jamestown]], where kids can board the ship replicas.'],
        ['Evening', 'Dinner in a Merchants Square eatery, or go back for the lantern tours. Staying at [[jellystone-williamsburg]] gives kids a cabin-and-campfire base instead of a hotel.'],
      ]},
      { label: 'Day 2: Thrills', steps: [
        ['All day', 'Spend it at [[busch-gardens]], or [[water-country]] in summer. On the way home, stop at [[yorktown]] if there is still energy.'],
      ]},
    ],
  },
  {
    id: 'beach-weekend', title: 'Virginia Beach Weekend', length: 'Two or three days', drive: '~1 hr 45 min', icon: '🏖️',
    blurb: 'Boardwalk fun, one rainy-day backup and a quieter state-park hike.',
    days: [
      { label: 'Day 1', steps: [
        ['Morning', 'Drive down early, and stop at [[vlm]] or Hampton Roads on the way if it is a long travel day.'],
        ['Afternoon', 'Beach time and the [[virginia-beach]] boardwalk.'],
      ]},
      { label: 'Day 2', steps: [
        ['Morning', 'Hike the Bald Cypress Trail in [[first-landing]].'],
        ['Afternoon', 'The [[virginia-aquarium]] if it rains, or more beach if it does not.'],
      ]},
    ],
  },
  {
    id: 'shenandoah-fall', title: 'Shenandoah Fall Foliage Weekend', length: 'Two days', drive: '~2.5 hours', icon: '🍂',
    blurb: 'Peak color is usually mid-October. Leave early and book far ahead.',
    days: [
      { label: 'Day 1', steps: [
        ['Morning', 'Drive up to [[shenandoah-np]] and take Skyline Drive with easy overlook stops.'],
        ['Afternoon', 'Short hikes with young kids, such as Stony Man or Limberlost. For a base with cabins, try [[jellystone-luray]] near Luray.'],
      ]},
      { label: 'Day 2', steps: [
        ['Morning', 'Underground at [[luray-caverns]], which is warm-ish and dry in any weather.'],
        ['Afternoon', 'Head home through [[carter-mountain]] for apple-picking if you are going via Charlottesville.'],
      ]},
    ],
  },
  {
    id: 'dc-day', title: 'A Day in Washington, DC', length: 'One long day', drive: '~2 hours', icon: '🗽',
    blurb: 'Pick two museums at most, build in a snack stop and take the train in.',
    days: [{ label: '', steps: [
      ['8:00', 'Leave early, park at a Metro station on the Virginia side and ride in.'],
      ['10:00', 'The [[dc-mall]] museums: Natural History or Air and Space.'],
      ['1:00', 'Picnic on the Mall.'],
      ['2:00', 'The [[national-zoo]] for a slower afternoon, or visit the monuments.'],
      ['5:00', 'Head home before rush hour, if you can.'],
    ]}],
  },
  {
    id: 'outer-banks', title: 'A Week at the Outer Banks', length: 'Five to seven days', drive: '~4 hours', icon: '🌊',
    blurb: 'Rent a house and use it as a base. The days sort themselves out.',
    days: [
      { label: 'Beach days', steps: [
        ['Any morning', 'Beach time. Bring a canopy and plenty of water.'],
        ['One afternoon', 'Fly a kite at [[jockeys-ridge]], and go at sunset.'],
      ]},
      { label: 'Adventure days', steps: [
        ['One day', 'The [[wright-brothers]] memorial and a nearby lighthouse climb.'],
        ['One day', 'A wild-horse tour in Corolla, and plan on four-wheel drive.'],
      ]},
    ],
  },
  {
    id: 'smokies', title: 'Smokies & Dollywood Long Weekend', length: 'Three or four days', drive: '~7 hours', icon: '⛰️',
    blurb: 'A long drive but a big payoff. Break the trip into two days if the kids are young.',
    days: [
      { label: 'Day 1', steps: [['All day', 'Drive down. Split it at [[biltmore]] or Asheville for a night if you want.']] },
      { label: 'Day 2', steps: [['All day', '[[dollywood]] from open to close.']] },
      { label: 'Day 3', steps: [['All day', 'The [[smokies]]: easy waterfalls, Cades Cove loop and Gatlinburg.']] },
    ],
  },
];
