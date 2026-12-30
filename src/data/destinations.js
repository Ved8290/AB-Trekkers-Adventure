import rajgadImg from '../assets/images/rajgad.jpg';
import rajgadTornaImg from '../assets/images/rajgad-torna.jpg';
import raigadImg from '../assets/images/raigad.jpg';
import kalsubaiImg from '../assets/images/kalsubai.jpg';
import harishImg from '../assets/images/harishchandragad.jpg';
import naneghatImg from '../assets/images/naneghat.jpg';
import vasotaImg from '../assets/images/vasota.jpg';
import aadraiImg from '../assets/images/aadrai.jpg';
import nanemachiImg from '../assets/images/nanemachi.jpg';
import groupImg from '../assets/images/group-trek.jpg';
import pavankhindImg from '../assets/images/pavankhind.jpg';
import kaasImg from '../assets/images/kaas.jpg';
import tailbailaImg from '../assets/images/tailbaila.jpg';
import stargazingImg from '../assets/images/stargazing.jpg';
import heroImg from '../assets/images/hero-sahyadri.jpg';
import campingImg from '../assets/images/camping.jpg';

const PLACEHOLDER_ITINERARY = [
  'Departure from Pune (exact pickup points and timings confirmed prior to batch)',
  'Arrival at base village, briefing, and guided trek commencement',
  'Exploration of key summit, fort, or wilderness trail points with certified first-aid support',
  'Descent, refreshment break, and return journey to Pune'
];

const PLACEHOLDER_INCLUDES = [
  'Guided expedition led by experienced AB Trekkers trek leaders',
  'Certified first-aid kit & support (Red Cross Society, Pune)',
  'Detailed inclusions (transport, meals, permits) confirmed per batch upon enquiry'
];

const PLACEHOLDER_EXCLUDES = [
  'Personal expenses, extra meals, and bottled water not specified for the batch',
  'Any costs arising from weather delays or unforeseen natural events',
  'Exact exclusions shared in the official batch brochure on WhatsApp'
];

const THINGS_TO_CARRY = [
  'Sturdy trekking shoes with good grip',
  'Reusable water bottles (minimum 2 litres recommended)',
  'Rain protection / poncho during monsoon season',
  'Personal medication, cap, and dry spare clothing',
  'Torch / headlamp for early morning or night trails',
  'Government photo ID'
];

const SAFETY_GUIDELINES = [
  'Always stay with the designated trek leader and sweep team.',
  'Follow Leave No Trace principles — carry all waste back to the base village.',
  'Strictly no alcohol or smoking during any trekking or adventure activity.',
  'Inform trek leaders immediately about any medical condition or discomfort.'
];

const DEFAULT_FAQS = [
  {
    q: 'How do I confirm a seat for this trek?',
    a: 'Submit a booking enquiry via WhatsApp. Our team will share confirmed upcoming dates, pickup schedule, batch fee, and registration instructions.'
  },
  {
    q: 'Are exact itinerary timings and prices fixed?',
    a: 'Operational schedules, route distances, and fees vary by season and batch size. Exact details are shared directly prior to confirmation.'
  },
  {
    q: 'What safety support is provided on treks?',
    a: 'Every batch is led by experienced Sahyadri trek leaders and carries certified first-aid support in association with Red Cross Society, Pune.'
  }
];

function createDest(item) {
  return {
    region: item.region || 'Maharashtra, India',
    difficulty: item.difficulty || 'To be confirmed per route',
    duration: item.duration || 'Confirmed per batch',
    distance: 'Shared in batch brochure',
    bestSeason: item.bestSeason || 'Monsoon & Winter',
    itinerary: PLACEHOLDER_ITINERARY,
    includes: PLACEHOLDER_INCLUDES,
    excludes: PLACEHOLDER_EXCLUDES,
    thingsToCarry: THINGS_TO_CARRY,
    safetyGuidelines: SAFETY_GUIDELINES,
    faqs: DEFAULT_FAQS,
    ...item
  };
}

export const DESTINATIONS = [
  // FORT TREKS
  createDest({
    slug: 'rajgad-fort',
    name: 'Rajgad Fort',
    category: 'Fort Treks',
    region: 'Velhe, Pune Region',
    image: rajgadImg,
    alt: 'Ancient stone ramparts of Rajgad Fort curving along a Sahyadri mountain ridge at sunrise',
    shortIntro: 'One of the most iconic former capitals of the Maratha Empire, known for its dramatic machis and sweeping views.',
    overview: 'Perched high in the Sahyadri ranges, Rajgad Fort offers an unforgettable blend of Maratha history, ridge walks, and expansive mountain panoramas. Ideal for both heritage enthusiasts and dedicated trekkers.'
  }),
  createDest({
    slug: 'rajgad-to-torna',
    name: 'Rajgad to Torna Range',
    category: 'Fort Treks',
    region: 'Velhe, Pune Region',
    image: rajgadTornaImg,
    alt: 'Trekkers walking along the misty green mountain ridge linking Rajgad Fort and Torna Fort',
    shortIntro: 'A classic high-ridge Sahyadri range trek linking two historic forts along sweeping mountain crests.',
    overview: 'Traversing the undulating ridge between Rajgad and Torna delivers continuous valley vistas, shifting cloud decks, and a true test of endurance across classic Western Ghats terrain.'
  }),
  createDest({
    slug: 'rajgad-to-raigad-r2r',
    name: 'Rajgad to Raigad Range (R2R)',
    category: 'Fort Treks',
    region: 'Pune – Raigad Belt',
    image: heroImg,
    alt: 'Layered misty Sahyadri mountain ranges stretching between hill forts',
    shortIntro: 'An ambitious multi-day endurance range trek following the historic corridor between two Maratha capitals.',
    overview: 'Designed for seasoned trekkers, the R2R range trek immerses participants in remote mountain passes, heritage villages, and dramatic Sahyadri landscapes. Exact route legs and schedules are shared upon enquiry.'
  }),
  createDest({
    slug: 'raigad',
    name: 'Raigad Fort Study Tour',
    category: 'Fort Treks',
    region: 'Mahad, Raigad District',
    image: raigadImg,
    alt: 'Historic stone arches and ruins of Raigad Fort surrounded by monsoon clouds',
    shortIntro: 'A curated historical study tour exploring the grand coronation capital of Chhatrapati Shivaji Maharaj.',
    overview: 'Go beyond sightseeing with our structured heritage walk covering the fort’s architecture, royal courts, water systems, and historical significance in Maharashtra.'
  }),
  createDest({
    slug: 'kalsubai',
    name: 'Kalsubai Peak',
    category: 'Fort Treks',
    region: 'Akole, Ahmednagar Region',
    image: kalsubaiImg,
    alt: 'Rocky summit trail of Kalsubai Peak rising above a sea of morning clouds',
    shortIntro: 'Ascend to the highest peak in Maharashtra for sunrise vistas above a blanket of Sahyadri clouds.',
    overview: 'Kalsubai draws trekkers throughout the year for its dramatic ridgeline climbs, iron ladders, summit shrine, and panoramic views across surrounding peaks.'
  }),
  createDest({
    slug: 'harishchandragad',
    name: 'Harishchandragad',
    category: 'Fort Treks',
    region: 'Malshej Region, Maharashtra',
    image: harishImg,
    alt: 'Sheer concave rock wall of Konkan Kada at Harishchandragad overlooking a misty valley',
    shortIntro: 'Ancient hilltop fort celebrated for its caves, temple heritage, and the sheer amphitheatre of Konkan Kada.',
    overview: 'Harishchandragad combines rugged climbing routes, atmospheric ancient rock-cut temples, and unforgettable cloud inversions along the dramatic edge of Konkan Kada.'
  }),
  createDest({
    slug: 'naneghat',
    name: 'Naneghat',
    category: 'Fort Treks',
    region: 'Junnar, Pune Region',
    image: naneghatImg,
    alt: 'Ancient stone pass corridor cutting through misty green cliffs at Naneghat',
    shortIntro: 'An ancient Satavahana-era mountain trade pass framed by towering basalt cliffs and monsoon mist.',
    overview: 'Walk through centuries of trade history carved directly into rock walls, with atmospheric fog rushing upward from the Konkan valley below.'
  }),
  createDest({
    slug: 'raireshwar-kenjalgad',
    name: 'Raireshwar & Kenjalgad',
    category: 'Fort Treks',
    region: 'Bhor, Pune Region',
    image: pavankhindImg,
    alt: 'Misty stone mountain pass and emerald Sahyadri forest trail',
    shortIntro: 'A scenic twin heritage exploration uniting the historic plateau of Raireshwar and nearby Kenjalgad.',
    overview: 'Experience serene plateaus, expansive valley views, and deep historical resonance on this thoughtfully paced Bhor-region expedition.'
  }),

  // JUNGLE AND WATERFALL TREKS
  createDest({
    slug: 'vasota',
    name: 'Vasota Fort Jungle Trek',
    category: 'Jungle & Waterfall Treks',
    region: 'Koyna Wildlife Region, Satara',
    image: vasotaImg,
    alt: 'Wooden boat resting on calm emerald Shivsagar Lake with forested hills of Vasota Fort in mist',
    shortIntro: 'Dense forest trails, a serene boat ride across Shivsagar Lake, and historic Vasota Fort — plus lakeside camping on selected batches.',
    overview: 'One of Maharashtra’s most thrilling wilderness experiences. Reach the trailhead by boat across Shivsagar Lake before trekking through protected emerald forest toward the summit ramparts of Vasota Fort.'
  }),
  createDest({
    slug: 'aadrai',
    name: 'Aadrai Jungle Trek',
    category: 'Jungle & Waterfall Treks',
    region: 'Malshej Ghat Region',
    image: aadraiImg,
    alt: 'Trekkers hiking along a mossy stream inside the dense Aadrai monsoon jungle',
    shortIntro: 'A quiet, misty monsoon rainforest trek beneath dense green canopy with streams and hidden cascades.',
    overview: 'Famous for its untouched forest atmosphere, Aadrai leads trekkers through mossy boulders, gentle streams, and mist-veiled Sahyadri foliage.'
  }),
  createDest({
    slug: 'nanemachi-satsada',
    name: 'Nanemachi & Satsada Waterfall',
    category: 'Jungle & Waterfall Treks',
    region: 'Mahad, Raigad District',
    image: nanemachiImg,
    alt: 'Powerful monsoon waterfall plunging into a turquoise rocky canyon at Nanemachi',
    shortIntro: 'Monsoon forest walks culminating at striking twin valley waterfalls nestled inside lush rock gorges.',
    overview: 'Immerse yourself in the raw energy of the Sahyadri monsoon with guided forest trails leading safely to the natural amphitheatres of Nanemachi and Satsada.'
  }),
  createDest({
    slug: 'lobhi-endurance-trek',
    name: 'LoBhi Endurance Trek',
    category: 'Jungle & Waterfall Treks',
    region: 'Lonavala – Bhimashankar Belt',
    image: groupImg,
    alt: 'Trekking team crossing a misty green mountain plateau during an endurance trek',
    shortIntro: 'A classic long-distance Sahyadri endurance challenge through changing forests, plateaus, and ridges.',
    overview: 'Built for trekkers seeking stamina and deeper wilderness immersion across the Lonavala to Bhimashankar mountain corridor. Batch dates and route checkpoints are confirmed on enquiry.'
  }),
  createDest({
    slug: 'panhala-to-pavankhind',
    name: 'Panhala to Pavankhind',
    category: 'Jungle & Waterfall Treks',
    region: 'Kolhapur Region, Maharashtra',
    image: pavankhindImg,
    alt: 'Historic wet cobblestone trail winding through misty green forest pass of Pavankhind',
    shortIntro: 'Walk the storied monsoon route honoring Maratha valour across misty forests and historic passes.',
    overview: 'An emotionally resonant heritage trek combining dense Sahyadri greenery, monsoon trails, and historical storytelling along the celebrated Panhala–Pavankhind corridor.'
  }),
  createDest({
    slug: 'kaas-pathar',
    name: 'Kaas Pathar',
    category: 'Jungle & Waterfall Treks',
    region: 'Satara, Maharashtra',
    image: kaasImg,
    alt: 'Rolling highland plateau carpeted in blooming pink and yellow wildflowers at Kaas Pathar',
    shortIntro: 'Explore the seasonal biodiversity and rolling wildflower carpet of Maharashtra’s highland plateau.',
    overview: 'During the post-monsoon bloom, Kaas Pathar transforms into a delicate landscape of seasonal flora, soft mist, and quiet highland horizons. Guided visits emphasize responsible tourism.'
  }),

  // SPECIAL ADVENTURES
  createDest({
    slug: 'tailbaila',
    name: 'Tailbaila Rock Climbing & Rappelling',
    category: 'Special Adventures',
    region: 'Lonavala – Mulshi Region',
    image: tailbailaImg,
    alt: 'Rock climber rappelling down the dramatic twin vertical basalt rock walls of Tailbaila',
    shortIntro: 'Technical outdoor rock climbing and rappelling against iconic vertical twin basalt walls.',
    overview: 'Supervised by experienced outdoor leaders with dedicated safety equipment, Tailbaila introduces adventure seekers to vertical cliff exposure in a dramatic Sahyadri setting.'
  }),
  createDest({
    slug: 'stargazing-camping',
    name: 'Stargazing & Meteor Shower Camping',
    category: 'Special Adventures',
    region: 'Dark-Sky Sahyadri Locations',
    image: stargazingImg,
    alt: 'Milky Way night sky glowing over expedition tents on a quiet Sahyadri ridge',
    shortIntro: 'Escape city light pollution for guided night-sky observation, meteor showers, and ridge camping.',
    overview: 'Held at carefully selected dark-sky locations across Maharashtra during clear winter and meteor-shower windows, blending calm overnight camping with awe-inspiring astronomy.'
  })
];

export const DESTINATION_CATEGORIES = [
  'All',
  'Fort Treks',
  'Jungle & Waterfall Treks',
  'Special Adventures'
];
