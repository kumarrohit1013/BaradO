import type { Product } from '../types';

export const HERO_SPREAD_IMAGE = '/src/assets/images/barado_hero_spread_1797865227850.jpg';

export const FREE_SHIPPING_THRESHOLD = 60;

export const PRODUCTS: Product[] = [
  {
    id: 'matcha-yuzu-bar',
    kind: 'bar',
    shortLabel: 'Matcha Yuzu',
    category: 'PROTEIN BAR · 12-PACK',
    name: 'Matcha Yuzu Crunch',
    price: 36,
    protein: '20g',
    kcal: '190',
    fiber: '6g',
    sugar: '1g',
    serving: '1 Bar (60g) · 12 Bars per Box',
    badge: 'Best Seller',
    image: '/src/assets/images/prod_matcha_yuzu_bar_1797865226152.jpg',
    fallbackTint: 'from-[#DCE8C8] to-[#B6D9A3]',
    desc: 'Ceremonial Uji matcha glaze layered over crispy puffed quinoa and bright yuzu citrus zest. Zero chalk, zero whey, all main-character energy.',
    ingredients:
      'Upcycled Yellow Pea Protein, Organic Pumpkin Seed Protein, Chicory Root Fiber, Puffed Quinoa, Ceremonial Uji Matcha, Cold-Pressed Yuzu Oil, Organic Coconut Nectar, Sea Salt.',
    tags: ['Dairy-Free', 'Soy-Free', 'Gluten-Free', 'Zero Sugar Alcohols'],
    meters: [
      { label: 'Crunch Factor', note: 'Crisp puffed quinoa snap', score: 9 },
      { label: 'Sweetness', note: 'Lightly kissed, zero crash', score: 4 },
      { label: 'Earthy Matcha', note: 'First-harvest Uji depth', score: 8 },
      { label: 'Citrus Zing', note: 'Bright yuzu wake-up call', score: 8 },
      { label: 'Chalkiness', note: '100% clean finish', score: 0 },
    ],
    arc: 'Opens with bright yuzu citrus snap, melts into creamy Uji matcha, and finishes crisp with toasted puffed quinoa.',
    pairing: 'Iced oat latte, 2pm library sprint, or post-pilates walk home.',
    mood: 'Main-character focus without the 3pm sugar crash.',
  },
  {
    id: 'pistachio-fudge-bar',
    kind: 'bar',
    shortLabel: 'Pistachio Fudge',
    category: 'PROTEIN BAR · 12-PACK',
    name: 'Salted Pistachio Fudge',
    price: 38,
    protein: '21g',
    kcal: '210',
    fiber: '7g',
    sugar: '2g',
    serving: '1 Bar (62g) · 12 Bars per Box',
    badge: 'Fan Favorite',
    image: '/src/assets/images/prod_pistachio_fudge_bar_1797865226884.jpg',
    fallbackTint: 'from-[#DFDACD] to-[#C2C9A8]',
    desc: 'Roasted Sicilian pistachio butter folded into silky dark cacao fudge with flaky sea salt. Basically a fancy bakery truffle with 21g plant protein.',
    ingredients:
      'Organic Pea & Oat Protein Blend, Roasted Pistachio Butter, Single-Origin Dark Cacao, Tapioca Prebiotic Fiber, Crushed Pistachios, Vanilla Bean, Maldon Sea Salt.',
    tags: ['Dairy-Free', 'Soy-Free', 'Gluten-Free', 'Zero Sugar Alcohols'],
    meters: [
      { label: 'Fudge Creaminess', note: 'Velvety truffle bite', score: 9 },
      { label: 'Sweetness', note: 'Rich dark cacao balance', score: 5 },
      { label: 'Nutty Roast', note: 'Real Sicilian pistachio', score: 10 },
      { label: 'Salty Pop', note: 'Flaky Maldon finish', score: 7 },
      { label: 'Chalkiness', note: '100% clean finish', score: 0 },
    ],
    arc: 'Hits with roasted pistachio warmth, deepens into dark cacao fudge, and leaves a crisp sea-salt sparkle.',
    pairing: 'Espresso tonic, late-night dessert craving, or weekend hike.',
    mood: 'Rich-auntie bakery energy packed into a gym-bag bar.',
  },
  {
    id: 'chili-mango-bar',
    kind: 'bar',
    shortLabel: 'Chili Mango',
    category: 'PROTEIN BAR · 12-PACK',
    name: 'Chili Mango Crunch',
    price: 36,
    protein: '20g',
    kcal: '185',
    fiber: '6g',
    sugar: '2g',
    serving: '1 Bar (58g) · 12 Bars per Box',
    badge: 'Limited Drop',
    image: '/src/assets/images/prod_chili_mango_bar_1797865227471.jpg',
    fallbackTint: 'from-[#F7E4BE] to-[#EBC48A]',
    desc: 'Sun-ripened Alphonso mango glaze with toasted coconut crisps and a gentle ancho chili kick. Sweet, tangy, and unapologetically bold.',
    ingredients:
      'Sprouted Brown Rice & Pea Protein, Freeze-Dried Alphonso Mango, Toasted Coconut Flakes, Ancho Chili Powder, Lime Zest, Soluble Cassava Fiber, Monk Fruit Extract.',
    tags: ['Dairy-Free', 'Soy-Free', 'Gluten-Free', 'Zero Sugar Alcohols'],
    meters: [
      { label: 'Crunch Factor', note: 'Toasted coconut crisps', score: 8 },
      { label: 'Sweetness', note: 'Juicy ripe mango', score: 6 },
      { label: 'Spice Kick', note: 'Warm ancho chili hum', score: 7 },
      { label: 'Tangy Lime', note: 'Zesty tropical lift', score: 9 },
      { label: 'Chalkiness', note: '100% clean finish', score: 0 },
    ],
    arc: 'Starts juicy with Alphonso mango, sparks with lime zest, and finishes with a playful ancho chili warmth.',
    pairing: 'Sparkling agua fresca, pre-run boost, or festival backpack.',
    mood: 'Golden-hour chaos in the best possible way.',
  },
  {
    id: 'horchata-powder',
    kind: 'powder',
    shortLabel: 'Horchata Oat',
    category: 'PROTEIN POWDER · 20 SERVINGS',
    name: 'Cinnamon Horchata Oat',
    price: 48,
    protein: '24g',
    kcal: '140',
    fiber: '4g',
    sugar: '0g',
    serving: '1 Scoop (34g) · 20 Servings per Tub',
    badge: 'Zero Grit',
    image: '/src/assets/images/prod_horchata_powder_1797865226807.jpg',
    fallbackTint: 'from-[#EFE6D7] to-[#D9C6AE]',
    desc: 'Velvety stone-milled oat milk protein spiced with Ceylon cinnamon and Madagascar vanilla. Shakes smooth in cold water—no blender needed.',
    ingredients:
      'Fermented Yellow Pea Isolate, Hydrolyzed Oat Protein, Organic Pumpkin Seed Protein, Ceylon Cinnamon, Madagascar Vanilla Bean, L-Glutamine, Stevia Leaf Reb-M.',
    tags: ['Dairy-Free', 'Soy-Free', 'Gluten-Free', 'Zero Sugar Alcohols'],
    meters: [
      { label: 'Silkiness', note: 'Zero grit in cold water', score: 10 },
      { label: 'Sweetness', note: 'Warm vanilla bean', score: 6 },
      { label: 'Cinnamon Spice', note: 'True Ceylon warmth', score: 8 },
      { label: 'Oat Creaminess', note: 'Barista-grade body', score: 9 },
      { label: 'Chalkiness', note: '100% clean finish', score: 0 },
    ],
    arc: 'Pours like chilled café horchata with sweet Ceylon cinnamon upfront and a creamy vanilla-oat finish.',
    pairing: 'Cold brew over ice, overnight oats, or post-lift shaker.',
    mood: 'Cozy Sunday café vibes at 7am on a Tuesday.',
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

export const PLANT_PILLARS = [
  {
    index: '01',
    title: 'Upcycled Protein Base',
    stat: '20–24g',
    statLabel: 'complete amino profile',
    description:
      'We pair fermented yellow pea isolate with organic pumpkin seed and hydrolyzed oat protein for complete leucine recovery using 72% less water than dairy whey.',
  },
  {
    index: '02',
    title: 'Zero Chalk Micro-Milling',
    stat: '0%',
    statLabel: 'grit or chalky finish',
    description:
      'Triple-milled botanical flours and toasted puffed quinoa layers create bakery-grade crunch and barista-smooth shakes in cold water with zero blender.',
  },
  {
    index: '03',
    title: 'Plastic-Neutral Drops',
    stat: '100%',
    statLabel: 'carbon-offset fulfillment',
    description:
      'Every box ships in FSC-certified kraft mailers with compostable cellulose inner wrappers. Orders over $60 unlock free carbon-neutral delivery.',
  },
];

export const MISSION_STATS = [
  { value: '0g', label: 'Dairy whey or added sugar' },
  { value: '20g+', label: 'Complete plant protein per bar' },
  { value: '72%', label: 'Lower water footprint than whey' },
  { value: '4.9', label: 'Average rating across 2,400+ drops' },
];
