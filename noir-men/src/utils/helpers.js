export const EGP_RATE = 50;
export const money = (n) =>
  n == null ? 'EGP 0' : `EGP ${Math.round(n * EGP_RATE).toLocaleString('en-US')}`;

export const isEmail = (v) => /^\S+@\S+\.\S+$/.test((v || '').trim());

export const formatDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const discountPct = (price, compareAt) =>
  compareAt > price ? Math.round(((compareAt - price) / compareAt) * 100) : 0;

export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const uid = () => `NM-${String(Date.now()).slice(-6)}`;

export const CART_KEY = (color, size) => `${color.toLowerCase()}:${size.toLowerCase()}`;

export const ORDER_STATUS_FLOW = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];