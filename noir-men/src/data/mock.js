import { PRODUCTS, IMG } from './catalog';

const pick = (arr, i) => arr[i % arr.length];

export const MOCK_ORDERS = [
  { id: 'NM-00451', date: '2026-09-12', status: 'Delivered', subtotal: 214, shipping: 16, discount: 0, total: 230, customer: 'Alex M.', email: 'alex@mail.com', address: '123 Main St, NY', method: 'Visa •••• 4242', shipped: '2026-09-13', carrier: 'FedEx', tracking: 'FDX-998877', items: [{ slug: 'relaxed-fit-tshirt', qty: 2, color: 'Black', size: 'M' }, { slug: 'court-low-sneaker', qty: 1, color: 'White', size: '42' }] },
  { id: 'NM-00450', date: '2026-09-11', status: 'Shipped', subtotal: 385, shipping: 0, discount: 0, total: 385, customer: 'Jordan K.', email: 'jordan@mail.com', address: '456 Oak Ave, LA', method: 'Apple Pay', shipped: '2026-09-12', carrier: 'UPS', tracking: 'UPS-112233', items: [{ slug: 'biker-leather-jacket', qty: 1, color: 'Black', size: 'L' }] },
  { id: 'NM-00449', date: '2026-09-10', status: 'Processing', subtotal: 200, shipping: 0, discount: 5, total: 195, customer: 'Sam R.', email: 'sam@mail.com', address: '789 Pine Rd, Chicago', method: 'Mastercard •••• 5555', shipped: '', carrier: '', tracking: '', items: [{ slug: 'essential-oxford-shirt', qty: 1, color: 'White', size: 'M' }, { slug: 'pleated-chino-trouser', qty: 1, color: 'Khaki', size: '32' }] },
  { id: 'NM-00448', date: '2026-09-09', status: 'Delivered', subtotal: 170, shipping: 0, discount: 0, total: 170, customer: 'Taylor N.', email: 'taylor@mail.com', address: '321 Elm St, Miami', method: 'Visa •••• 4242', shipped: '2026-09-10', carrier: 'FedEx', tracking: 'FDX-445566', items: [{ slug: 'heavyweight-hoodie', qty: 1, color: 'Black', size: 'L' }, { slug: 'nato-strap-watch', qty: 1, color: 'Black', size: 'One Size' }] },
  { id: 'NM-00447', date: '2026-09-07', status: 'Cancelled', subtotal: 130, shipping: 0, discount: 0, total: 130, customer: 'Casey W.', email: 'casey@mail.com', address: '654 Maple Dr, Seattle', method: 'PayPal', shipped: '', carrier: '', tracking: '', items: [{ slug: 'runner-2-sneaker', qty: 1, color: 'White', size: '43' }] },
  { id: 'NM-00446', date: '2026-09-05', status: 'Delivered', subtotal: 420, shipping: 0, discount: 0, total: 420, customer: 'Morgan L.', email: 'morgan@mail.com', address: '987 Cedar Ln, Austin', method: 'Visa •••• 4242', shipped: '2026-09-06', carrier: 'USPS', tracking: 'USPS-778899', items: [{ slug: 'wool-car-coat', qty: 1, color: 'Camel', size: 'M' }] },
];

export const MOCK_CUSTOMERS = [
  { id: 1, name: 'Alex M.', email: 'alex@mail.com', since: '2025-06-12', orders: 3, spent: 512, avatar: IMG('1617137968427-85924c800a22', 200), status: 'Active' },
  { id: 2, name: 'Jordan K.', email: 'jordan@mail.com', since: '2025-08-01', orders: 2, spent: 465, avatar: IMG('1552374196-1ab2a1c593e8', 200), status: 'Active' },
  { id: 3, name: 'Sam R.', email: 'sam@mail.com', since: '2025-11-20', orders: 1, spent: 195, avatar: IMG('1507003211169-0a1dd7228f2d', 200), status: 'Active' },
  { id: 4, name: 'Taylor N.', email: 'taylor@mail.com', since: '2026-01-05', orders: 2, spent: 340, avatar: IMG('1492562080023-ab3db95bfbce', 200), status: 'Active' },
  { id: 5, name: 'Casey W.', email: 'casey@mail.com', since: '2026-03-18', orders: 1, spent: 130, avatar: IMG('1509942774463-acf339cf87d5', 200), status: 'Inactive' },
];

export const MOCK_COUPONS = [
  { code: 'BASE10', type: 'Percent', value: 10, uses: 34, max: 200, expires: '2026-12-31', active: true },
  { code: 'WELCOME15', type: 'Percent', value: 15, uses: 120, max: 500, expires: '2026-12-31', active: true },
  { code: 'FLAT50', type: 'Fixed', value: 50, uses: 18, max: 50, expires: '2026-10-15', active: true },
  { code: 'AUTUMN25', type: 'Percent', value: 25, uses: 0, max: 100, expires: '2026-10-31', active: false },
];

export const MOCK_REVIEWS = [
  { id: 1, product: 'relaxed-fit-tshirt', author: 'Alex M.', rating: 5, title: 'Best tee I own', body: 'Heavier than expected, the drape is incredible. Bought two more.', date: '2026-09-08', status: 'Approved' },
  { id: 2, product: 'biker-leather-jacket', author: 'Jordan K.', rating: 5, title: 'Worth every penny', body: 'The leather quality is on par with brands charging twice as much. Runs true to size.', date: '2026-09-05', status: 'Approved' },
  { id: 3, product: 'essential-oxford-shirt', author: 'Sam R.', rating: 4, title: 'Clean and structured', body: 'Great shirt for the office. Collar could be slightly stiffer.', date: '2026-09-01', status: 'Approved' },
  { id: 4, product: 'court-low-sneaker', author: 'Taylor N.', rating: 5, title: 'All-day comfort', body: 'Took these on a 10k walk day zero break-in needed.', date: '2026-08-28', status: 'Approved' },
  { id: 5, product: 'merino-crew-knit', author: 'Casey W.', rating: 4, title: 'Very warm', body: 'Perfect autumn knit. Slightly boxy in the body, but that is the cut.', date: '2026-08-20', status: 'Pending' },
  { id: 6, product: 'heavyweight-hoodie', author: 'Morgan L.', rating: 5, title: 'Thick and warm', body: 'This is the hoodie I have been looking for. Heavy terry, perfect weight.', date: '2026-08-15', status: 'Approved' },
];

export const FAQ_DATA = [
  { q: 'How long does shipping take?', a: 'Domestic orders ship within 1-2 business days. Standard delivery takes 3-5 days. Express is 1-2 days.' },
  { q: 'What is your return policy?', a: 'Returns are accepted within 30 days of delivery for unworn items in original packaging. We provide a prepaid return label.' },
  { q: 'Do you offer international shipping?', a: 'Yes, we ship worldwide. International delivery takes 7-14 business days depending on destination.' },
  { q: 'How do I find my size?', a: 'Each product page includes a size guide with chest, waist, and length measurements in both inches and centimeters.' },
  { q: 'Can I exchange an item?', a: 'Yes, exchanges are free within 30 days. Contact us and we will arrange the swap and ship the new item immediately.' },
  { q: 'Are your products sustainable?', a: 'We source OEKO-TEX certified fabrics and work exclusively with audited factories. We publish our supply chain data annually.' },
];