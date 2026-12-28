import { slugify } from '../utils/helpers';

// All images are verified-working Unsplash photo IDs (200 OK).
export const IMG = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORY_SPECS = {
  'T-Shirts': { fabric: '100% Organic Combed Cotton', weight: '260–280 GSM', fit: 'Relaxed Boxy Fit', care: 'Machine wash cold, dry flat' },
  Shirts: { fabric: 'Two-Fold European Cotton & Flax', weight: '165 GSM', fit: 'Tailored Drape', care: 'Cold gentle wash, steam finish' },
  Polo: { fabric: 'Combed Mercerized Cotton Knit', weight: '240 GSM', fit: 'Modern Classic', care: 'Machine wash cold, lay flat' },
  Knitwear: { fabric: 'Extra-Fine Geelong Merino & Loopback Terry', weight: '480 GSM', fit: 'Structured Relaxed', care: 'Hand wash cold or dry clean' },
  Jeans: { fabric: '13oz Japanese Selvedge & Organic Denim', weight: '13 oz / yd²', fit: 'True Straight / Taper', care: 'Wash inside out, hang dry' },
  Trousers: { fabric: 'Virgin Wool-Blend Suiting & Brushed Twill', weight: '290 GSM', fit: 'High-Rise Tailored', care: 'Dry clean or delicate cold wash' },
  Overshirts: { fabric: 'Heavy Brushed Cotton & 8-Wale Corduroy', weight: '360 GSM', fit: 'Boxy Layering Cut', care: 'Cold wash, tumble low' },
  Jackets: { fabric: 'Full-Grain Lamb Leather & Double-Faced Wool', weight: '520 GSM', fit: 'Architectural Outer Cut', care: 'Specialist clean only' },
  Shorts: { fabric: 'European Flax Linen, Cupro Lined', weight: '210 GSM', fit: 'Tailored Above-Knee', care: 'Cold gentle wash' },
  Sneakers: { fabric: 'Italian Calfskin Upper, Natural Rubber Cupsole', weight: 'Hand-lasted', fit: 'True to EU size', care: 'Wipe with damp cloth, cedar tree' },
  Accessories: { fabric: '316L Brushed Steel & Vegetable-Tanned Leather', weight: 'Atelier Grade', fit: 'Universal Fit', care: 'Condition leather seasonally' },
};

const P = (slug, name, category, price, compareAt = 0, img, gallery, colors, sizes, stock, flags, sku, blurb) => {
  const spec = CATEGORY_SPECS[category] || CATEGORY_SPECS['T-Shirts'];
  return {
    slug,
    name,
    category,
    price,
    compareAt,
    img: IMG(img),
    gallery: gallery.map((g) => IMG(g)),
    colors,
    sizes,
    stock,
    isNew: flags.includes('new'),
    isBest: flags.includes('best'),
    isSale: flags.includes('sale'),
    sku,
    blurb,
    ...spec,
  };
};

export const CATEGORIES = [
  { name: 'T-Shirts', path: 't-shirts' },
  { name: 'Shirts', path: 'shirts' },
  { name: 'Polo', path: 'polo' },
  { name: 'Knitwear', path: 'knitwear' },
  { name: 'Jeans', path: 'jeans' },
  { name: 'Trousers', path: 'trousers' },
  { name: 'Overshirts', path: 'overshirts' },
  { name: 'Jackets', path: 'jackets' },
  { name: 'Shorts', path: 'shorts' },
  { name: 'Sneakers', path: 'sneakers' },
  { name: 'Accessories', path: 'accessories' },
];

export const CATEGORY_META = {
  't-shirts': { name: 'T-Shirts', blurb: 'Heavyweight combed cottons with engineered shoulder drops.' },
  shirts: { name: 'Shirts', blurb: 'Brushed oxford, European flax linen and crisp poplin.' },
  polo: { name: 'Polo', blurb: 'Fully-fashioned knitted polos with clean architectural collars.' },
  knitwear: { name: 'Knitwear', blurb: 'Extra-fine Geelong merino and 480gsm loopback terry.' },
  jeans: { name: 'Jeans', blurb: '13oz Japanese selvedge and raw indigo denim.' },
  trousers: { name: 'Trousers', blurb: 'High-rise tailored wool, single-pleat chinos and lounge pants.' },
  overshirts: { name: 'Overshirts', blurb: 'Transitional shirt-jackets finished with corozo hardware.' },
  jackets: { name: 'Jackets', blurb: 'Double-faced wool coats, lamb leather and matte bombers.' },
  shorts: { name: 'Shorts', blurb: 'Tailored warm-weather lengths in breathable linen.' },
  sneakers: { name: 'Sneakers', blurb: 'Italian calfskin court silhouettes on sculpted cupsoles.' },
  accessories: { name: 'Accessories', blurb: 'Precision field watches and vegetable-tanned leather goods.' },
};

const S = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS = [
  P('relaxed-fit-tshirt', 'Relaxed Fit T-Shirt', 'T-Shirts', 42, 52, '1617137968427-85924c800a22', ['1521572163474-6864f9cf17ab', '1539109136881-3be0616acf4b'], ['Black', 'White', 'Grey', 'Olive'], S, 120, ['new', 'best'], 'NM-TS-001', '240gsm combed cotton with a dropped shoulder and clean finish.'),
  P('heavyweight-black-tee', 'Heavyweight Black Tee', 'T-Shirts', 48, 60, '1521572163474-6864f9cf17ab', ['1617137968427-85924c800a22', '1576566588028-4147f3842f27'], ['Black', 'White', 'Charcoal'], S, 90, ['new'], 'NM-TS-002', 'A boxy 280gsm tee that holds its shape wash after wash.'),
  P('essential-crew-tee', 'Essential Crew Tee', 'T-Shirts', 38, 0, '1576566588028-4147f3842f27', ['1539109136881-3be0616acf4b', '1627225924765-552d49cf47ad'], ['White', 'Grey'], S, 140, ['best'], 'NM-TS-003', 'The everyday crew, pre-shrunk and garment-dyed.'),
  P('essential-oxford-shirt', 'Essential Oxford Shirt', 'Shirts', 95, 110, '1596755094514-f87e34085b2c', ['1552374196-1ab2a1c593e8', '1520975954732-35dd22299614'], ['White', 'Sky Blue', 'Black'], S, 60, ['best'], 'NM-SH-004', 'Garment-washed oxford cloth with a brushed matte hand.'),
  P('oversized-cotton-shirt', 'Oversized Cotton Shirt', 'Shirts', 110, 0, '1603252109303-2751441dd157', ['1520975954732-35dd22299614', '1596755094514-f87e34085b2c'], ['White', 'Sand', 'Charcoal'], S, 45, ['new'], 'NM-SH-005', 'Relaxed over-fit in a breathable two-fold cotton broadcloth.'),
  P('relaxed-linen-shirt', 'Relaxed Linen Shirt', 'Shirts', 120, 140, '1520975954732-35dd22299614', ['1507003211169-0a1dd7228f2d', '1596755094514-f87e34085b2c'], ['Natural', 'Oat'], S, 33, ['sale'], 'NM-SH-006', 'Airy European flax with a lived-in broken crease.'),
  P('essential-knit-polo', 'Essential Knit Polo', 'Polo', 85, 0, '1552374196-1ab2a1c593e8', ['1576871337622-98d48d1cf531', '1551028719-00167b16eac5'], ['Black', 'Navy', 'White'], S, 70, ['best'], 'NM-PL-007', 'A knitted polo collar with ribbed cuff and hem.'),
  P('performance-pique-polo', 'Performance Piqué Polo', 'Polo', 78, 92, '1576871337622-98d48d1cf531', ['1552374196-1ab2a1c593e8', '1583743814966-8936f5b7be1a'], ['White', 'Black', 'Grey'], S, 40, ['new'], 'NM-PL-008', 'Moisture-wicking piqué, engineered for movement.'),
  P('straight-fit-denim', 'Straight Fit Denim', 'Jeans', 110, 0, '1473966968600-fa801b869a1a', ['1605812860427-4024433a70fd', '1591014083199-e0745cd6a1d3'], ['Indigo', 'Black'], ['28', '30', '32', '34', '36'], 80, ['best'], 'NM-JN-009', '13oz raw denim in a true straight leg.'),
  P('slim-tapered-jeans', 'Slim Tapered Jeans', 'Jeans', 120, 0, '1605812860427-4024433a70fd', ['1473966968600-fa801b869a1a', '1553062407-98eeb64c6a62'], ['Indigo', 'Dark Grey'], ['28', '30', '32', '34', '36'], 64, [], 'NM-JN-010', 'Slim through the seat, tapering cleanly to the ankle.'),
  P('relaxed-carpenter-jeans', 'Relaxed Carpenter Jeans', 'Jeans', 135, 0, '1553062407-98eeb64c6a62', ['1473966968600-fa801b869a1a', '1605812860427-4024433a70fd'], ['Indigo Wash'], ['28', '30', '32', '34', '36'], 28, ['sale'], 'NM-JN-011', 'A workwear take with an easy, low-crotch drape.'),
  P('tailored-black-trousers', 'Tailored Black Trousers', 'Trousers', 135, 150, '1620012253295-c15cc3e65df4', ['1591047139829-d91aecb6caea', '1583743814966-8936f5b7be1a'], ['Black'], ['28', '30', '32', '34', '36'], 55, ['new'], 'NM-TR-012', 'High-rise tailored trousers in a wool-blend suiting twill.'),
  P('pleated-chino-trouser', 'Pleated Chino Trouser', 'Trousers', 105, 0, '1591047139829-d91aecb6caea', ['1620012253295-c15cc3e65df4', '1583743814966-8936f5b7be1a'], ['Khaki', 'Oat', 'Black'], ['28', '30', '32', '34', '36'], 74, ['best'], 'NM-TR-013', 'Single-pleat chinos with a sharp, clean taper.'),
  P('track-jogger-pant', 'Track Jogger Pant', 'Trousers', 85, 0, '1591047139829-d91aecb6caea', ['1624378439575-d8705ad7ae80', '1627225924765-552d49cf47ad'], ['Black', 'Grey'], S, 60, [], 'NM-TR-014', 'French terry joggers with a brushed, relaxed leg.'),
  P('premium-bomber-jacket', 'Premium Bomber Jacket', 'Jackets', 240, 290, '1593030761757-71fae45fa0e7', ['1611312449408-fcece27cdbb7', '1516826957135-700dedea698c'], ['Black', 'Olive'], S, 30, ['new'], 'NM-JK-015', 'A high-density nylon bomber with matte hardware.'),
  P('biker-leather-jacket', 'Biker Leather Jacket', 'Jackets', 385, 440, '1531384441138-2736e62e0919', ['1553062407-98eeb64c6a62', '1593030761757-71fae45fa0e7'], ['Black'], S, 18, ['best'], 'NM-JK-016', 'Lamb leather with our signature asymmetric zip.'),
  P('wool-car-coat', 'Wool Car Coat', 'Jackets', 420, 0, '1542272604-787c3835535d', ['1611312449408-fcece27cdbb7', '1519085360753-af0119f7cbe7'], ['Camel', 'Black'], S, 14, ['sale'], 'NM-JK-017', 'Full-length double-faced wool with a concealed placket.'),
  P('field-blazer', 'Field Blazer', 'Jackets', 210, 0, '1594938291221-94f18cbb5660', ['1519085360753-af0119f7cbe7', '1583743814966-8936f5b7be1a'], ['Charcoal', 'Black'], S, 26, [], 'NM-JK-018', 'A soft-structured unlined jacket for sharp but easy dressing.'),
  P('minimal-overshirt', 'Minimal Overshirt', 'Overshirts', 150, 0, '1551028719-00167b16eac5', ['1553062407-98eeb64c6a62', '1611312449408-fcece27cdbb7'], ['Black', 'Olive', 'Sand'], S, 44, ['new'], 'NM-OV-019', 'An unstructured shirt-jacket with corozo buttons.'),
  P('corduroy-overshirt', 'Corduroy Overshirt', 'Overshirts', 165, 185, '1611312449408-fcece27cdbb7', ['1520975954732-35dd22299614', '1551028719-00167b16eac5'], ['Camel', 'Brown'], S, 22, ['sale'], 'NM-OV-020', 'Eight-wale cotton corduroy in a boxy overshirt cut.'),
  P('merino-crew-knit', 'Merino Crew Knit', 'Knitwear', 145, 0, '1576871337622-98d48d1cf531', ['1627225924765-552d49cf47ad', '1509942774463-acf339cf87d5'], ['Charcoal', 'Black', 'Ivory'], S, 38, ['best'], 'NM-KN-021', 'Extra-fine geelong merino, fully-fashioned.'),
  P('heavyweight-hoodie', 'Heavyweight Hoodie', 'Knitwear', 130, 150, '1624378439575-d8705ad7ae80', ['1627225924765-552d49cf47ad', '1509942774463-acf339cf87d5'], ['Black', 'Stone'], S, 52, ['new'], 'NM-KN-022', '480gsm loopback terry with a double-layered hood.'),
  P('tailored-linen-short', 'Tailored Linen Short', 'Shorts', 75, 0, '1554568218-0f1715e72254', ['1523398002811-999ca8dec234', '1520975954732-35dd22299614'], ['Sand', 'Black'], S, 48, [], 'NM-ST-023', 'Pleated above-the-knee linen shorts, fully lined.'),
  P('nato-strap-watch', 'NATO Strap Watch', 'Accessories', 180, 0, '1524592094714-0f0654e20314', ['1546868871-7041f2a55e12', '1516826957135-700dedea698c'], ['Black', 'Olive'], ['One Size'], 25, ['best'], 'NM-AC-024', 'A 40mm timepiece on a quick-release seatbelt NATO.'),
  P('tactical-field-watch', 'Tactical Field Watch', 'Accessories', 240, 0, '1546868871-7041f2a55e12', ['1524592094714-0f0654e20314', '1516826957135-700dedea698c'], ['Black'], ['One Size'], 18, [], 'NM-AC-025', 'Sapphire crystal, 100m water resistance, and tritium lume.'),
  P('leather-card-holder', 'Leather Card Holder', 'Accessories', 65, 0, '1516826957135-700dedea698c', ['1531384441138-2736e62e0919', '1553062407-98eeb64c6a62'], ['Black', 'Brown'], ['One Size'], 60, ['new'], 'NM-AC-026', 'Vegetable-tanned leather that patinas beautifully.'),
  P('court-low-sneaker', 'Court Low Sneaker', 'Sneakers', 130, 0, '1560769629-975ec94e6a86', ['1591195853828-11db59a44f6b', '1549298916-b41d501d3772'], ['White', 'Black'], ['40', '41', '42', '43', '44', '45'], 36, ['best'], 'NM-SN-027', 'A clean court silhouette on a cupsole with cushioned footbed.'),
  P('runner-2-sneaker', 'Runner 2.0 Sneaker', 'Sneakers', 110, 125, '1549298916-b41d501d3772', ['1591195853828-11db59a44f6b', '1560769629-975ec94e6a86'], ['White', 'Black/White'], ['40', '41', '42', '43', '44', '45'], 40, ['new'], 'NM-SN-028', 'Remastered runner with a sculpted shock-absorbing sole.'),
];

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const byCategory = (cat) => PRODUCTS.filter((p) => slugify(p.category) === slugify(cat));
export const byFlag = (key) => PRODUCTS.filter((p) => p[key]);
export const searchProducts = (q) => {
  const t = q.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(t) || p.category.toLowerCase().includes(t) || p.sku.toLowerCase().includes(t) || p.blurb.toLowerCase().includes(t)
  );
};
export const featured = () => PRODUCTS.filter((p) => p.isBest).slice(0, 8);
export const newArrivals = () => PRODUCTS.filter((p) => p.isNew).slice(0, 8);
