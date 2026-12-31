import { createContext, useContext, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MOCK_COUPONS, MOCK_ORDERS, MOCK_REVIEWS } from '../data/mock';
import { CATEGORIES, CATEGORY_META, PRODUCTS } from '../data/catalog';
import { CART_KEY, money } from '../utils/helpers';

const StoreContext = createContext(null);

export const useStore = () => useContext(StoreContext);

let toastSeq = 0;

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_FEE = 12;
export const EXPRESS_SHIPPING_FEE = 24;

export function StoreProvider({ children }) {
  const [products, setProducts] = useLocalStorage('nm_products_v2', PRODUCTS);
  const [categories, setCategories] = useLocalStorage(
    'nm_categories_v2',
    CATEGORIES.map((c) => ({
      ...c,
      blurb: CATEGORY_META[c.path]?.blurb || '',
      active: true,
    }))
  );
  const [reviews, setReviews] = useLocalStorage('nm_reviews_v2', MOCK_REVIEWS);
  const [cart, setCart] = useLocalStorage('nm_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('nm_wishlist', []);
  const [recent, setRecent] = useLocalStorage('nm_recent', []);
  const [coupons, setCoupons] = useLocalStorage('base_coupons_v1', MOCK_COUPONS);
  const [appliedCouponCode, setAppliedCouponCode] = useLocalStorage('nm_applied_coupon', '');
  const [orders, setOrders] = useLocalStorage('nm_orders_v2', MOCK_ORDERS);
  const [customer, setCustomer] = useLocalStorage('nm_customer', null);
  const [savedAddress, setSavedAddress] = useLocalStorage('nm_address', {
    address: '24 Zamalek Corniche St',
    apartment: 'Suite 4B',
    city: 'Cairo',
    zip: '11211',
    country: 'Egypt',
  });
  const [storeSettings, setStoreSettings] = useLocalStorage('base_settings_v1', {
    storeName: 'BASE - بيز',
    tagline: 'Premium Menswear',
    email: 'support@basemen.com',
    phone: '+1 (212) 555-0198',
    address: '245 Greene Street, New York, NY 10003',
    currency: 'EGP',
    timezone: 'Africa/Cairo',
    shippingThreshold: String(FREE_SHIPPING_THRESHOLD),
    expressRate: String(EXPRESS_SHIPPING_FEE),
    flatRate: String(STANDARD_SHIPPING_FEE),
    returns: '30',
    newsletter: true,
    sms: false,
  });

  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewSlug, setQuickViewSlug] = useState(null);

  const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

  const notify = (message, tone = 'ok') => {
    const id = ++toastSeq;
    setToasts((t) => [...t, { id, message, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };

  const dismissToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const recordRecent = (slug) =>
    setRecent((r) => [slug, ...r.filter((s) => s !== slug)].slice(0, 8));

  const addToCart = (slug, color, size, qty = 1) => {
    const product = getProductBySlug(slug);
    if (!product || product.stock === 0) return;
    const chosenColor = color || product.colors[0];
    const chosenSize = size || product.sizes[0];
    const key = `${slug}|${CART_KEY(chosenColor, chosenSize)}`;
    setCart((c) => {
      const found = c.find((i) => i.key === key);
      if (found) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i));
      return [
        ...c,
        {
          key,
          slug,
          name: product.name,
          price: product.price,
          image: product.img,
          color: chosenColor,
          size: chosenSize,
          qty,
        },
      ];
    });
    notify(`${product.name} (${chosenSize}) added to bag`);
    recordRecent(slug);
  };

  const updateQty = (key, qty) => {
    if (qty < 1) return setCart((c) => c.filter((i) => i.key !== key));
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 10) } : i)));
  };

  const removeFromCart = (key) => setCart((c) => c.filter((i) => i.key !== key));

  const clearCart = () => {
    setCart([]);
    setAppliedCouponCode('');
  };

  const toggleWishlist = (slug) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    setWishlist((w) => {
      const has = w.includes(slug);
      notify(
        has ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
        has ? 'muted' : 'ok'
      );
      return has ? w.filter((s) => s !== slug) : [slug, ...w];
    });
  };

  const subtotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);

  const validateCoupon = (code) => {
    const clean = (code || '').trim();
    if (!clean) return { ok: false, message: 'Enter a coupon code.' };
    const c = coupons.find((x) => x.code.toLowerCase() === clean.toLowerCase());
    if (!c) return { ok: false, message: 'Invalid coupon code.' };
    if (!c.active) return { ok: false, message: 'This coupon is no longer active.' };
    if (c.expires && new Date(c.expires) < new Date()) return { ok: false, message: 'This coupon has expired.' };
    if (c.uses >= c.max) return { ok: false, message: 'This coupon has reached its usage limit.' };
    return { ok: true, coupon: c };
  };

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const res = validateCoupon(appliedCouponCode);
    return res.ok ? res.coupon : null;
  }, [appliedCouponCode, coupons]);

  const computeDiscount = (sub, couponObj = activeCoupon) => {
    if (!couponObj || sub <= 0) return 0;
    const cut =
      couponObj.type === 'Fixed'
        ? couponObj.value
        : Math.round((sub * couponObj.value) / 100);
    return Math.min(cut, sub);
  };

  const applyCouponToCart = (code) => {
    const res = validateCoupon(code);
    if (res.ok) {
      setAppliedCouponCode(res.coupon.code);
      notify(`Coupon ${res.coupon.code} applied`);
    }
    return res;
  };

  const removeCoupon = () => {
    setAppliedCouponCode('');
    notify('Coupon removed', 'muted');
  };

  const threshold = Number(storeSettings.shippingThreshold) || FREE_SHIPPING_THRESHOLD;
  const standardFee = Number(storeSettings.flatRate) || STANDARD_SHIPPING_FEE;
  const expressFee = Number(storeSettings.expressRate) || EXPRESS_SHIPPING_FEE;

  const freeShipping = subtotal() >= threshold;
  const freeShippingProgress = Math.min(subtotal() / threshold, 1);

  const placeOrder = (details) => {
    const sub = subtotal();
    const shippingMethod = details.shippingMethod || 'standard';
    const shippingCost = shippingMethod === 'express' ? expressFee : sub >= threshold ? 0 : standardFee;
    const discountAmt = computeDiscount(sub);
    const totalAmt = Math.max(sub + shippingCost - discountAmt, 0);

    const order = {
      id: `NM-${String(40000 + Math.floor(Math.random() * 9000))}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'Processing',
      items: cart,
      subtotal: sub,
      shipping: shippingCost,
      shippingMethod,
      discount: discountAmt,
      couponCode: activeCoupon?.code || '',
      total: totalAmt,
      customer: details.customerName || customer?.name || 'Guest',
      email: details.email,
      address: details.address,
      city: details.city,
      zip: details.zip,
      country: details.country,
      method: details.payment,
      shipped: '',
      carrier: shippingMethod === 'express' ? 'DHL Express' : 'Aramex Priority',
      tracking: '',
    };

    setOrders((o) => [order, ...o]);

    // Decrement stock for purchased products
    setProducts((prev) =>
      prev.map((p) => {
        const bought = cart.filter((item) => item.slug === p.slug).reduce((s, item) => s + item.qty, 0);
        if (!bought) return p;
        return { ...p, stock: Math.max(0, p.stock - bought) };
      })
    );

    // Increment coupon usage
    if (activeCoupon) {
      setCoupons((prev) =>
        prev.map((c) => (c.code === activeCoupon.code ? { ...c, uses: c.uses + 1 } : c))
      );
    }

    clearCart();
    return order;
  };

  const upsertProduct = (data) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.slug === data.slug);
      if (exists) return prev.map((p) => (p.slug === data.slug ? { ...p, ...data } : p));
      return [data, ...prev];
    });
  };

  const deleteProduct = (slug) => {
    setProducts((prev) => prev.filter((p) => p.slug !== slug));
  };

  const updateProductStock = (slug, stock) => {
    const clean = Math.max(0, Number(stock) || 0);
    setProducts((prev) => prev.map((p) => (p.slug === slug ? { ...p, stock: clean } : p)));
  };

  const addReview = (slug, { author, rating, title, body }) => {
    const newRev = {
      id: Date.now(),
      product: slug,
      author: author.trim(),
      rating: Number(rating),
      title: title.trim(),
      body: body.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Approved',
    };
    setReviews((prev) => [newRev, ...prev]);
    notify('Review published — thank you');
    return newRev;
  };

  const updateReviewStatus = (id, status) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    notify(status === 'Approved' ? 'Review published' : 'Review rejected', status === 'Approved' ? 'ok' : 'muted');
  };

  const hydrateOrderItems = (items = []) =>
    items.map((item, idx) => {
      const prod = getProductBySlug(item.slug);
      return {
        ...item,
        key: item.key || `${item.slug}|${CART_KEY(item.color || 'Black', item.size || 'M')}|${idx}`,
        name: item.name || prod?.name || item.slug,
        image: item.image || prod?.img || '',
        price: item.price ?? prod?.price ?? 0,
      };
    });

  const login = (name, email) => {
    setCustomer({ name, email, memberSince: '2026', newsletter: true });
    notify(`Welcome back, ${name.split(' ')[0]}`);
  };

  const updateCustomerProfile = (updates) => {
    setCustomer((prev) => (prev ? { ...prev, ...updates } : prev));
    notify('Profile updated');
  };

  const logout = () => {
    setCustomer(null);
    notify('Signed out', 'muted');
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wishlistProducts = wishlist.map(getProductBySlug).filter(Boolean);
  const quickViewProduct = quickViewSlug ? getProductBySlug(quickViewSlug) : null;

  const value = useMemo(
    () => ({
      products, setProducts, getProductBySlug, upsertProduct, deleteProduct, updateProductStock,
      categories, setCategories,
      reviews, setReviews, addReview, updateReviewStatus,
      cart, setCart, cartCount, cartOpen, setCartOpen, subtotal,
      freeShipping, freeShippingProgress, threshold, standardFee, expressFee,
      wishlist, toggleWishlist, wishlistProducts,
      recent, recordRecent,
      coupons, setCoupons, applyCoupon: validateCoupon,
      appliedCoupon: activeCoupon, applyCouponToCart, removeCoupon, computeDiscount,
      orders, setOrders, placeOrder, hydrateOrderItems,
      customer, login, logout, updateCustomerProfile,
      savedAddress, setSavedAddress,
      storeSettings, setStoreSettings,
      quickViewProduct, openQuickView: setQuickViewSlug, closeQuickView: () => setQuickViewSlug(null),
      toasts, notify, dismissToast,
      addToCart, updateQty, removeFromCart, clearCart,
      money,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      products, categories, reviews, cart, wishlist, recent, coupons,
      appliedCouponCode, orders, customer, savedAddress, storeSettings,
      toasts, cartOpen, quickViewSlug,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
