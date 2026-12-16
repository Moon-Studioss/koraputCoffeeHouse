// Everything specific to Koraput Coffee House lives in this file.
// Lines marked CONFIRM are guesses or placeholders: check them with the owner before launch.

export const cafe = {
  name: 'Koraput Coffee House',
  tagline: 'The Highland Coffee Ritual',
  place: 'Semiliguda',
  // CONFIRM: read off the Google Maps listing photo
  address: ['Opposite Lemon Castle, Main Road', 'Semiliguda, NH 26, OCC Nagar', 'Koraput, Odisha'],
  // CONFIRM: Google says it closes at 9 PM; the opening time is a guess
  hours: [
    ['Monday – Friday:', '9:00 AM – 9:00 PM'],
    ['Saturday:', '9:00 AM – 9:00 PM'],
    ['Sunday:', '9:00 AM – 9:00 PM'],
  ],
  phone: '+91 00000 00000', // CONFIRM
  whatsapp: '910000000000', // CONFIRM: country code + number, digits only
  instagram: 'https://www.instagram.com/', // CONFIRM
  maps: 'https://www.google.com/maps/search/?api=1&query=Koraput+Coffee+House+Semiliguda',
  mapEmbed: 'https://www.google.com/maps?q=Koraput+Coffee+House+Semiliguda&output=embed',
  credit: 'Moon Studios',
}

// CONFIRM: the owner's own words beat ours.
export const story = {
  teaser:
    'Koraput sits high in the Eastern Ghats, and coffee has grown on these hills for decades. We built a house for it: cane chairs, chess on the tables, and nobody rushing you out.',
  intro:
    'Koraput Coffee House is a small café on Semiliguda main road, built around the coffee these hills are known for.',
  tiles: [
    { name: 'The Hills', text: 'Koraput sits high in the Eastern Ghats, and coffee has grown on these slopes for decades.' },
    { name: 'The House', text: 'Cane chairs, chess on the tables, warm light after dark, and nobody rushing you out.' },
  ],
}

export const closing = {
  title: ['Join The', 'Ritual'],
  text: 'New brews and weekend specials go up on our Instagram first.',
}

// Drop photos into public/photos/ with these exact names. Missing ones show a labelled placeholder.
const p = (file, alt) => ({ src: `/photos/${file}`, alt })

export const photos = {
  logo: p('logo.png', 'Koraput Coffee House badge'),
  heroCup: p('coffee-cup-inHand.webp', 'An iced coffee held up inside the café'),
  tiramisu: p('tiramisu-jar.webp', 'Tiramisu in a branded glass jar'),
  storefront: p('storefront-night.webp', 'The café front lit up at night'),
  texture: p('closeup-coffee-beans.webp', 'Roasted coffee beans on a wooden table'),
  interior: p('interior-wide.webp', 'Guests at cane chairs and tables inside the café'),
  barista: p('barista.webp', 'A barista pouring milk into a cappuccino'),
  chess: p('chess-table.webp', 'A chess board set up between two coffees'),
  counter: p('interior.webp', 'The counter, with the menu chalked on three boards behind it'),
  seating: p('interior2.webp', 'Cane chairs, a blue sofa and the "Your Daily Dose of Dopamine" wall'),
  gallery: [
    p('bun-maska.webp', 'Bun maska next to a hot coffee'),
    p('2coffee-cup.webp', 'Two Koraput Coffee House cups on a wooden tray'),
    p('chess-table2.webp', 'A chess game with an iced coffee and a croissant'),
    p('coffee-cup-inHand.webp', 'An iced coffee held up inside the café'),
    p('barista.webp', 'A barista pouring milk into a cappuccino'),
    p('chess-table.webp', 'A chess board set up between two coffees'),
    p('tiramisu-jar.webp', 'Tiramisu in a branded glass jar'),
    p('cold-coffee.webp', 'Iced coffee in a Koraput Coffee House cup'),
  ],
}

// Read off the chalkboards behind the counter (Google Maps photo, Nov 2026).
// `pick: true` puts an item on the "House Picks" receipt on the home page. Items without a price show the name only.
// `flavours: true` on a category lets the order page offer these as an add-on.
export const flavours = { price: 20, names: ['Vanilla', 'Caramel', 'Hazelnut', 'Irish'] }
const flavour = `Add a flavour for ₹${flavours.price}: vanilla, caramel, hazelnut or Irish.`

export const menu = [
  {
    name: 'The Coffee Bar',
    desc: flavour,
    flavours: true,
    items: [
      { name: 'Espresso', price: 75 },
      { name: 'Doppio', price: 99 },
      { name: 'Americano', price: 109 },
      { name: 'Cappuccino', price: 119, pick: true },
      { name: 'Latte', price: 129 },
      { name: 'Mochaccino', price: 139, pick: true },
    ],
  },
  {
    name: 'Beyond Coffee',
    items: [{ name: 'Hot Chocolate', price: 99 }],
  },
  {
    name: 'Chilled Classics',
    desc: flavour,
    flavours: true,
    items: [
      { name: 'Classic Cold Coffee', price: 149, pick: true },
      { name: 'Iced Americano', price: 119 },
      { name: 'Iced Latte', price: 139 },
      { name: 'Iced Mocha', price: 149 },
      { name: 'Vietnamese Iced Coffee', price: 159, pick: true },
      { name: 'Spanish Iced Latte', price: 169, pick: true },
    ],
  },
  {
    name: 'Frappés',
    items: [
      { name: 'Oreo / Kit-Kat', price: 189 },
      { name: 'Vanilla / Hazelnut / Caramel / Irish', price: 169 },
    ],
  },
  {
    // CONFIRM: the counter monitor hides the price and the last flavour(s) on the board
    name: 'Thick Shakes',
    items: [{ name: 'Oreo' }, { name: 'Blueberry' }, { name: 'Kit-Kat' }, { name: 'Mango' }],
  },
  {
    // CONFIRM: prices (none on the board)
    name: 'Also Serving',
    items: [
      { name: 'Croissant Sandwich' },
      { name: 'Tiramisu' },
      { name: 'Bun Maska' }, // from their "Tiramisu | Bun Maska" poster, not on the board
      { name: 'Cheesecake' },
      { name: 'Waffles' },
      { name: 'Brownie' },
    ],
  },
  {
    // CONFIRM: prices (none on the board)
    name: 'Quick Bites',
    items: [
      { name: 'Cheese Balls' },
      { name: 'Nuggets' },
      { name: 'Spring Rolls' },
      { name: 'Fingers' },
      { name: 'Pops' },
      { name: 'French Fries' },
    ],
  },
]

export const favourites = menu.flatMap((c) => c.items).filter((i) => i.pick)

// From their Google Maps reviews (Dec 2026), quoted word for word and cut at sentence ends to fit the cards.
export const reviews = [
  { text: 'Special shoutout to the Tiramisu, which is genuinely to die for!', name: 'Ananya P., on Google' },
  { text: 'Cozy atmosphere with great treats and the best coffee you’ll find!', name: 'Sampurna P., on Google' },
  { text: 'Came for coffee, stayed for the vibes!', name: 'Satyabrath R., on Google' },
]
