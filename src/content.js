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

// Read off the printed table menu (photo, Dec 2026). Prices marked "hand-corrected" were fixed on the card in marker.
// `pick: true` puts an item on the "House Picks" receipt on the home page. Items without a price show the name only.
// `extra` on a category lets the order page offer that add-on with every item in it.
// Items named "A / B" open a pick-one sheet on the order page.
const flavours = { label: 'Add a flavour', price: 20, names: ['Hazelnut', 'Caramel', 'Irish Cream', 'Vanilla'] }
const flavour = `Add a flavour for ₹${flavours.price}: hazelnut, caramel, Irish cream or vanilla.`
const scoop = { label: 'Add a scoop', price: 20, names: ['Vanilla ice cream'] }

export const menu = [
  {
    name: 'The Coffee Bar',
    desc: flavour,
    extra: flavours,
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
    name: 'Chilled Classics',
    desc: flavour,
    extra: flavours,
    items: [
      { name: 'Classic Cold Coffee', price: 149, pick: true },
      { name: 'Iced Americano', price: 119 },
      { name: 'Iced Latte', price: 139 },
      { name: 'Iced Mocha', price: 149 },
      { name: 'Vietnamese Iced Coffee', price: 159, pick: true },
      { name: 'Spanish Iced Latte', price: 169, pick: true },
      { name: 'Affogato', price: 125 },
    ],
  },
  {
    name: 'Frappés',
    items: [
      { name: 'Vanilla / Hazelnut / Caramel / Irish Cream', price: 169 },
      { name: 'Oreo / KitKat', price: 189 },
    ],
  },
  {
    name: 'Thick Shakes',
    items: [
      { name: 'Oreo / Blueberry / KitKat / Brownie', price: 135 },
      { name: 'Mango / Strawberry / Vanilla', price: 99 },
    ],
  },
  {
    name: 'Beyond the Bean',
    items: [{ name: 'Classic Hot Chocolate', price: 99 }],
  },
  {
    name: 'The Savoury Side',
    items: [
      { name: 'French Fries', price: 99 },
      { name: 'Loaded French Fries', price: 125 },
      { name: 'Peri-Peri French Fries', price: 109 },
      { name: 'Veg Chilli Cheese Balls', price: 119 },
      { name: 'Veg Spring Rolls', price: 125 }, // hand-corrected
      { name: 'Mushroom Cheese Pockets', price: 129 },
      { name: 'Paneer Cheese Pockets', price: 129 },
      { name: 'Paneer Spring Rolls', price: 135 },
    ],
  },
  {
    name: 'Non-Veg Bites',
    items: [
      { name: 'Chicken Nuggets', price: 134 }, // hand-corrected. CONFIRM: reads 134, could be 139
      { name: 'Peri-Peri Chicken Fingers', price: 139 }, // hand-corrected
      { name: 'Chicken Cheese Balls', price: 135 },
      { name: 'Chicken Pops', price: 149 },
    ],
  },
  {
    name: 'The Sandwich Studio',
    items: [
      { name: 'Creamy Mushroom Sandwich', price: 139 },
      { name: 'Paneer Tandoori Sandwich', price: 139 },
      { name: 'Cheese Corn Sandwich', price: 139 }, // handwritten onto the card
      { name: 'Chicken Tandoori Sandwich', price: 159 },
      { name: 'Creamy Chicken Sandwich', price: 159 },
    ],
  },
  {
    name: 'The Croissant Collection',
    items: [
      { name: 'Chocolate Croissant', price: 129 },
      { name: 'Creamy Mushroom Croissant Sandwich', price: 169 },
      { name: 'Tandoori Paneer Croissant Sandwich', price: 169 },
      { name: 'Creamy Chicken Croissant Sandwich', price: 179 },
      { name: 'Tandoori Chicken Croissant Sandwich', price: 179 },
    ],
  },
  {
    name: 'The Waffle Atelier',
    desc: `Add a scoop of vanilla ice cream to any waffle for ₹${scoop.price}.`,
    extra: scoop,
    items: [
      { name: 'Belgian White Chocolate Twist Waffle', price: 134 },
      { name: 'DBC, Death by Chocolate', price: 169 },
      { name: 'French Biscoff Waffle', price: 129 },
      { name: 'French Nutella Waffle', price: 129 },
      { name: 'Red Velvet Nutella Waffle', price: 139 },
      { name: 'Red Velvet White Chocolate Waffle', price: 139 },
    ],
  },
  {
    name: 'Bun Maska Special',
    items: [{ name: 'Bun Maska', price: 89 }],
  },
  {
    name: 'The Cheesecake Affair',
    items: [
      { name: 'Biscoff Cheesecake', price: 179 },
      { name: 'Blueberry Cheesecake', price: 169 },
      { name: 'Classic Cheesecake', price: 149 },
      { name: 'Mango Cheesecake', price: 159 },
      { name: 'Nutella Cheesecake', price: 179 },
      { name: 'Strawberry Cheesecake', price: 159 },
    ],
  },
  {
    name: 'Brownie Indulgence',
    items: [
      { name: 'Classic Brownie', price: 109 }, // hand-corrected
      { name: 'Brownie with Ice Cream', price: 129 },
    ],
  },
  {
    name: 'The Tiramisu Collection',
    items: [
      { name: 'Biscoff Tiramisu', price: 174 },
      { name: 'Blueberry Tiramisu', price: 169 },
      { name: 'Classic Tiramisu', price: 149 },
      { name: 'Mango Tiramisu', price: 159 },
      { name: 'Nutella Tiramisu', price: 174 },
      { name: 'Strawberry Tiramisu', price: 159 },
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
