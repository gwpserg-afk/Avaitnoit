// Avait — SS25 catalog (real product photography in /public/products).
// NOTE: prices are placeholders — tell me the real ones and I'll drop them in.

const SIZES_APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const SIZES_BOTTOM = ['28', '30', '32', '34', '36']

const SHIPPING = [
  'SHIPPING & RETURNS',
  'Free shipping over $200. Ships within 2–4 business days. 14-day returns on unworn pieces with tags.',
]

const raw = [
  {
    id: 1,
    slug: 'avait-crewneck-black',
    name: 'Avait Crewneck',
    color: 'Washed Black',
    category: 'Tops',
    price: 130,
    code: 'AV–CRW–01',
    image: '/products/crewneck-black.jpg',
    sizes: SIZES_APPAREL,
    fill: true,
    tileBg: 'black',
    pageBg: 'dark',
    blurb:
      'Heavyweight loopback crewneck, garment-dyed to a washed black, finished with the Avait signature at the chest. Boxy, dropped shoulder, built to be worn until it earns its creases.',
    material: '450gsm heavyweight cotton, garment-dyed. Pre-washed for minimal shrinkage.',
  },
  {
    id: 2,
    slug: 'avait-hoodie-cobalt',
    name: 'Avait Hoodie',
    color: 'Cobalt',
    category: 'Tops',
    price: 150,
    code: 'AV–HD–01',
    image: '/products/hoodie-cobalt.jpg',
    sizes: SIZES_APPAREL,
    blurb:
      'Boxy heavyweight hoodie in a sun-faded cobalt, carrying the AV monogram. Dense fleece, considered proportions.',
    material: '480gsm brushed-back fleece, pigment-dyed.',
  },
  {
    id: 3,
    slug: 'avait-sweatpants-black',
    name: 'Avait Sweatpants',
    color: 'Washed Black',
    category: 'Bottoms',
    price: 120,
    code: 'AV–SWP–01',
    image: '/products/sweatpants-black.jpg',
    sizes: SIZES_APPAREL,
    blurb:
      'Relaxed garment-dyed sweatpants in washed black, Avait signature at the hip. Tapered through the ankle.',
    material: '450gsm heavyweight cotton, garment-dyed.',
  },
  {
    id: 4,
    slug: 'avait-sweatpants-grey',
    name: 'Avait Sweatpants',
    color: 'Heather Grey',
    category: 'Bottoms',
    price: 120,
    code: 'AV–SWP–02',
    image: '/products/sweatpants-grey.jpg',
    sizes: SIZES_APPAREL,
    fill: true,
    pageBg: 'light',
    soldOut: ['XS', 'XL', 'XXL'],
    blurb:
      'Relaxed heather-grey sweatpants with the vertical AVAIT running down the leg.',
    material: '450gsm heavyweight cotton.',
  },
  {
    id: 5,
    slug: 'avait-sweatpants-cobalt',
    name: 'Avait Sweatpants',
    color: 'Cobalt',
    category: 'Bottoms',
    price: 120,
    code: 'AV–SWP–03',
    image: '/products/sweatpants-cobalt.jpg',
    sizes: SIZES_APPAREL,
    blurb: 'Sun-faded cobalt sweatpants with the AV monogram. Heavyweight, relaxed.',
    material: '450gsm heavyweight cotton, pigment-dyed.',
  },
  {
    id: 6,
    slug: 'leather-shorts-black',
    name: 'Leather Shorts',
    color: 'Black',
    category: 'Bottoms',
    price: 190,
    code: 'AV–SHT–01',
    image: '/products/leather-shorts-black.jpg',
    sizes: SIZES_BOTTOM,
    blurb:
      'Long-line five-pocket leather shorts in matte black, Avait signature at the hem. The statement piece.',
    material: 'Full-grain leather. Antique hardware.',
  },
  {
    id: 7,
    slug: 'carpenter-shorts-sand',
    name: 'Carpenter Shorts',
    color: 'Faded Sand',
    category: 'Bottoms',
    price: 120,
    code: 'AV–SHT–02',
    image: '/products/carpenter-shorts-sand.jpg',
    sizes: SIZES_BOTTOM,
    blurb: 'Double-knee carpenter shorts in hand-faded sand denim. Roomy, utilitarian.',
    material: '14oz cotton denim, hand-faded.',
  },
  {
    id: 8,
    slug: 'corduroy-shorts-butter',
    name: 'Corduroy Carpenter Shorts',
    color: 'Butter',
    category: 'Bottoms',
    price: 110,
    code: 'AV–SHT–03',
    image: '/products/corduroy-shorts-butter.jpg',
    sizes: SIZES_BOTTOM,
    blurb:
      'Corduroy carpenter shorts in butter, oversized Avait script across the front. Soft wide-wale cord.',
    material: 'Cotton wide-wale corduroy, washed.',
  },
]

export const products = raw.map((p) => ({
  ...p,
  collection: 'SS25',
  description: p.blurb,
  details: [['DETAILS', p.blurb], ['MATERIALS', p.material], SHIPPING],
}))

export const categories = ['All', 'Tops', 'Bottoms']

// Featured piece (hero / "the drop") + backward-compatible single export
export const product = products[0]

export const getProduct = (slug) =>
  products.find((p) => p.slug === slug) || products[0]

export const related = (slug, n = 4) =>
  products.filter((p) => p.slug !== slug).slice(0, n)
