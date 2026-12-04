// ─────────────────────────────────────────────────────────────
//  ALL EDITABLE CONTENT LIVES HERE.
//  Swap images by changing the `src` paths (put photos in /public/images).
// ─────────────────────────────────────────────────────────────
const base = import.meta.env.BASE_URL

export const brand = {
  name: 'Katha & Compass',
  tagline: 'Every Journey Has a Story.',
  supporting: [
    'Find Your Direction. Discover Your Story.',
    'Where Every Journey Becomes a Story.',
    'Beyond Destinations, Into Stories.',
    'Collect Moments. Discover Stories.',
  ],
}

// Navigation. Add real pages/sections here later (About, Destinations, Contact…)
export const nav = [
  { label: 'Our Story', href: '#story' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Launching Soon', href: '#soon' },
]

export const hero = {
  image: `${base}images/hero.svg`,
  imageAlt: 'Sun rising over layered green mountain ridges',
  label: 'Our Journey Begins Soon',
  headingLines: ['Every Journey', 'Begins With', 'a Story.'],
  text: "Something beautiful is taking shape. We're bringing together destinations, experiences and stories worth remembering. Your next journey with Katha & Compass is just around the corner.",
  cta: 'Coming Soon',
  note: 'Stay curious. Stay tuned.',
}

export const intro = {
  label: 'Who We Are',
  heading: 'More Than Just a Journey.',
  text: "At Katha & Compass, we believe every destination has a story and every journey has something special to offer. We're working on creating travel experiences that bring people, places and cultures closer together.",
  pillars: [
    { title: 'Katha', body: 'Stories, experiences, culture and memories.' },
    { title: 'Compass', body: 'Direction, exploration and discovering new places.' },
  ],
}

// Mood categories only — NOT confirmed destinations or packages.
export const inspiration = {
  label: 'Visual Inspiration',
  heading: 'Where our compass is pointing.',
  note: 'Moods we are dreaming about — not itineraries, yet.',
  items: [
    { id: 'mountains', no: '01', title: 'Mountains & Nature', caption: 'Quiet peaks, cold air and wide horizons.', src: `${base}images/mountains.svg`, alt: 'Snow-capped mountains above a green valley', span: 'md:col-span-7', ratio: 'aspect-[4/5] md:aspect-[7/6]' },
    { id: 'heritage', no: '02', title: 'Culture & Heritage', caption: 'Arches, courtyards and centuries of katha.', src: `${base}images/heritage.svg`, alt: 'Row of carved arches at dusk', span: 'md:col-span-5', ratio: 'aspect-[4/5]' },
    { id: 'coastal', no: '03', title: 'Coastal Escapes', caption: 'Slow tides, palm shadows, golden evenings.', src: `${base}images/coastal.svg`, alt: 'Sunset over a calm sea with a palm tree', span: 'md:col-span-5', ratio: 'aspect-[4/5]' },
    { id: 'roads', no: '04', title: 'Roads Less Travelled', caption: 'Winding roads and the joy of not rushing.', src: `${base}images/roads.svg`, alt: 'A winding road leading toward distant hills', span: 'md:col-span-7', ratio: 'aspect-[4/5] md:aspect-[7/6]' },
  ],
}

export const announcement = {
  label: 'Launching Soon',
  heading: 'Our Compass Is Set. Our Stories Are Next.',
  text: "We're preparing something special. Katha & Compass will be here soon. Until then, keep dreaming about your next destination.",
  badge: 'KATHA & COMPASS — COMING SOON',
}

// Add real links only. Empty list = no icons rendered. Example:
// { name: 'Instagram', href: 'https://instagram.com/yourhandle' }
export const socials = []
