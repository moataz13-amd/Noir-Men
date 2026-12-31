import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { useScrollLock, useEscape } from '../../hooks/useLocalStorage';
import { CATEGORIES } from '../../data/catalog';
import { isEmail, money } from '../../utils/helpers';
import { Button, Modal, Qty } from '../ui/UI';
import {
  BrandLogo,
  IconArrowRight,
  IconBag,
  IconCheck,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from '../ui/Icons';
import { SizeSelector, Swatches } from '../product/ProductBits';

const NAV = [
  { label: 'New Arrivals', to: '/shop', param: 'flag=new', flag: 'new' },
  { label: 'Best Sellers', to: '/shop', param: 'flag=best', flag: 'best' },
  { label: 'Sale', to: '/shop', param: 'flag=sale', flag: 'sale' },
];

export function Header() {
  const { cartCount, wishlist, setCartOpen, customer, threshold, storeSettings } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeFlag = new URLSearchParams(location.search).get('flag');
  const shopActive =
    (location.pathname.startsWith('/shop') && !activeFlag) || location.pathname.startsWith('/category');

  const goto = (to, param) => {
    setMenuOpen(false);
    navigate(`${to}${param ? `?${param}` : ''}`);
  };

  const initials = customer?.name
    ? customer.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '';

  return (
    <>
      <header className="nm-header">
        <div className="nm-topbar">
          <span>Complimentary shipping over {money(threshold)}</span>
          <span className="nm-topbar-sep">·</span>
          <span>{storeSettings.returns || 30}-Day Returns</span>
          <span className="nm-topbar-sep hidden-sm">·</span>
          <span className="hidden-sm">Fall / Winter 26 Atelier</span>
        </div>
        <div className="container nm-header-inner">
          <button className="nm-icobtn bur" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <IconMenu />
          </button>
          <Link to="/" className="nm-logo" aria-label="BASE - بيز Home">
            <BrandLogo height={22} />
          </Link>

          <nav className="nm-nav" aria-label="Main navigation">
            {NAV.map((n) => (
              <div key={n.label} className="nm-nav-item">
                <button
                  className={`nm-label ${activeFlag === n.flag ? 'on' : ''}`}
                  onClick={() => goto(n.to, n.param)}
                >
                  {n.label}
                </button>
                {n.label === 'New Arrivals' && <MegaMenu onPick={(p) => goto(n.to, p)} />}
              </div>
            ))}
            <button className={`nm-label ${shopActive ? 'on' : ''}`} onClick={() => goto('/shop')}>
              Shop All
            </button>
            <Link to="/about" className={`nm-label ${location.pathname === '/about' ? 'on' : ''}`}>
              Atelier
            </Link>
          </nav>

          <div className="nm-icons">
            <button className="nm-icobtn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <IconSearch />
            </button>
            <Link to="/wishlist" className="nm-icobtn" aria-label="Wishlist">
              <IconHeart filled={wishlist.length > 0} />
              {wishlist.length > 0 && <span className="nm-count">{wishlist.length}</span>}
            </Link>
            <Link
              to={customer ? '/account' : '/login'}
              className="nm-icobtn"
              aria-label={customer ? 'Account' : 'Sign in'}
              title={customer ? customer.name : 'Sign in'}
            >
              {customer ? <span className="nm-avatar-pill">{initials || 'BS'}</span> : <IconUser />}
            </Link>
            <button className="nm-icobtn" onClick={() => setCartOpen(true)} aria-label="Shopping bag">
              <IconBag />
              {cartCount > 0 && <span className="nm-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
      {typeof document !== 'undefined' &&
        createPortal(<MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNav={goto} />, document.body)}
      {typeof document !== 'undefined' &&
        createPortal(<SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />, document.body)}
      {typeof document !== 'undefined' && createPortal(<QuickViewModal />, document.body)}
    </>
  );
}

function MegaMenu({ onPick }) {
  const { categories } = useStore();
  const activeCats = categories.filter((c) => c.active !== false);
  const cols = [
    activeCats.slice(0, 5).map((c) => ({ name: c.name, to: `/category/${c.path}` })),
    [
      { name: 'Signature Knits', to: '/category/knitwear' },
      { name: 'Selvedge Denim', to: '/category/jeans' },
      { name: 'Tailored Trousers', to: '/category/trousers' },
      { name: 'Transitional Layers', to: '/category/overshirts' },
    ],
    [
      { name: 'Explore All', to: '/shop' },
      { name: 'Fall / Winter 26', to: '/shop?flag=new' },
      { name: 'Best Sellers', to: '/shop?flag=best' },
      { name: 'Private Sale', to: '/shop?flag=sale' },
    ],
  ];
  return (
    <div className="mega">
      <div className="container mega-grid">
        <div className="mega-cols">
          {cols.map((col, i) => (
            <div key={i}>
              <h4>{i === 0 ? 'Categories' : i === 1 ? 'Curated Edits' : 'Discover'}</h4>
              {col.map((l) => (
                <Link key={l.name} to={l.to} onClick={() => onPick('')}>
                  {l.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <Link to="/category/jackets" className="mega-feat" onClick={() => onPick('')}>
          <img
            src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=900&q=80"
            alt="Leather jackets"
            loading="lazy"
          />
          <div>
            <small>Atelier Highlight</small>
            <span>Outerwear. Engineered for daily uniform.</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, onNav }) {
  const { categories, customer } = useStore();
  useScrollLock(open);
  useEscape(onClose, open);
  return (
    <div className={`m-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="m-menu-head">
        <Link to="/" className="nm-logo" onClick={onClose} aria-label="BASE - بيز Home">
          <BrandLogo height={20} />
        </Link>
        <button className="drawer-close" onClick={onClose} aria-label="Close menu">
          <IconClose />
        </button>
      </div>
      <nav className="menu-list">
        {NAV.map((n) => (
          <button key={n.label} className="menu-link" onClick={() => onNav(n.to, n.param)}>
            {n.label} <IconArrowRight />
          </button>
        ))}
        <button className="menu-link" onClick={() => onNav('/shop')}>
          Shop All <IconArrowRight />
        </button>
        <button className="menu-link" onClick={() => onNav('/about')}>
          The Atelier <IconArrowRight />
        </button>
        <button className="menu-link" onClick={() => onNav(customer ? '/account' : '/login')}>
          {customer ? `Account (${customer.name.split(' ')[0]})` : 'Sign In'} <IconArrowRight />
        </button>
      </nav>
      <div className="sec-kicker" style={{ marginTop: 28 }}>Categories</div>
      <div className="menu-sublist">
        {(categories.length ? categories : CATEGORIES).map((c) => (
          <Link key={c.path} to={`/category/${c.path}`} onClick={onClose}>
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

const POPULAR_SEARCHES = ['Bomber', 'Merino', 'Selvedge', 'Oxford', 'Leather', 'Sneaker'];

function SearchOverlay({ open, onClose }) {
  const { products } = useStore();
  const [q, setQ] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  useScrollLock(open);
  useEscape(onClose, open);
  if (!open) return null;

  const trimmed = q.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.sku.toLowerCase().includes(trimmed) ||
            p.blurb.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) {
      setErr('Type a product, category or SKU to search');
      return;
    }
    setErr('');
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setQ('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-md">
        <div className="modal-head">
          <h3>Search Atelier</h3>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
            <IconClose size={16} />
          </button>
        </div>
        <form className="modal-body" onSubmit={submit} noValidate>
          <div className="searchbox">
            <span className="searchbox-ico">
              <IconSearch size={16} />
            </span>
            <input
              autoFocus
              className="input"
              placeholder="Search coats, merino, SKU…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setErr('');
              }}
            />
          </div>
          {err && (
            <p className="err-text" style={{ marginTop: 8 }}>
              {err}
            </p>
          )}

          {!trimmed && (
            <div>
              <div className="field-label" style={{ marginTop: 18 }}>
                Popular searches
              </div>
              <div className="search-tags">
                {POPULAR_SEARCHES.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="chip"
                    onClick={() => setQ(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {trimmed && (
            <div className="search-results">
              {matches.length === 0 ? (
                <p className="muted small">No exact matches for “{q}”. Press Search to browse.</p>
              ) : (
                matches.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/product/${p.slug}`}
                    className="search-hit"
                    onClick={() => {
                      setQ('');
                      onClose();
                    }}
                  >
                    <img src={p.img} alt={p.name} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                      <div className="faint small">{p.category} · {p.sku}</div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{money(p.price)}</div>
                  </Link>
                ))
              )}
            </div>
          )}

          <div className="modal-actions">
            <Button type="submit" variant="primary" block>
              View all results <IconArrowRight size={14} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function QuickViewModal() {
  const { quickViewProduct: p, closeQuickView, addToCart, toggleWishlist, wishlist, notify } = useStore();
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');

  useEffect(() => {
    if (p) {
      setColor(p.colors[0] || '');
      setSize(p.sizes[0] || '');
    }
  }, [p]);

  if (!p) return null;
  const isWished = wishlist.includes(p.slug);

  const handleAdd = () => {
    if (!color) return notify('Please select a color', 'muted');
    if (!size) return notify('Please select a size', 'muted');
    addToCart(p.slug, color, size, 1);
    closeQuickView();
  };

  return (
    <Modal open={!!p} onClose={closeQuickView} title={p.name} size="lg">
      <div className="qv-grid">
        <div className="qv-img">
          <img src={p.img} alt={p.name} />
        </div>
        <div>
          <span className="pd-cat">{p.category}</span>
          <div className="pd-price" style={{ marginTop: 8 }}>
            <strong className={p.isSale ? 'err-text' : ''}>{money(p.price)}</strong>
            {p.compareAt > 0 && <span className="cmp">{money(p.compareAt)}</span>}
          </div>
          <p className="pd-blurb" style={{ marginBottom: 18 }}>
            {p.blurb}
          </p>
          <div className="pd-section">
            <div className="pd-section-label">Color — {color}</div>
            <Swatches colors={p.colors} value={color} onChange={setColor} required />
          </div>
          <div className="pd-section">
            <div className="pd-section-label">Size — {size}</div>
            <SizeSelector sizes={p.sizes} value={size} onChange={setSize} required />
          </div>
          <div className="flex-center mt-2" style={{ gap: 10 }}>
            <Button
              variant="primary"
              style={{ flex: 1 }}
              onClick={handleAdd}
              disabled={p.stock === 0}
            >
              {p.stock === 0 ? 'Sold out' : `Add to bag — ${money(p.price)}`}
            </Button>
            <button
              type="button"
              className={`pwish ${isWished ? 'on' : ''}`}
              onClick={() => toggleWishlist(p.slug)}
              aria-label="Toggle wishlist"
            >
              <IconHeart filled={isWished} />
            </button>
          </div>
          <div className="pd-meta mt-3">
            <div><b>Fabric —</b> {p.fabric}</div>
            <div><b>Weight —</b> {p.weight}</div>
            <div>
              <Link to={`/product/${p.slug}`} className="btn btn-text mt-1" onClick={closeQuickView}>
                View full specifications →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Footer() {
  const { notify, storeSettings } = useStore();
  const [email, setEmail] = useState('');
  const [nlErr, setNlErr] = useState('');
  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return setNlErr('Enter your email');
    if (!isEmail(email)) return setNlErr('Enter a valid email');
    setNlErr('');
    notify('Subscribed — welcome to the BASE private list');
    setEmail('');
  };
  return (
    <footer className="nm-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">
              <BrandLogo height={26} />
            </div>
            <p className="footer-tag">
              BASE - بيز · Architectural menswear in heavyweight natural fibers. Designed for daily permanence.
            </p>
            <div className="flex-center" style={{ gap: 16 }}>
              <button type="button" className="btn-text" onClick={() => notify('@basemen on Instagram', 'muted')}>
                Instagram
              </button>
              <button type="button" className="btn-text" onClick={() => notify('@basemen on TikTok', 'muted')}>
                TikTok
              </button>
              <Link to="/admin" className="btn-text">
                Admin Console
              </Link>
            </div>
          </div>
          {[
            {
              h: 'Shop',
              links: [
                { l: 'New Arrivals', to: '/shop?flag=new' },
                { l: 'Best Sellers', to: '/shop?flag=best' },
                { l: 'Outerwear', to: '/category/jackets' },
                { l: 'Knitwear', to: '/category/knitwear' },
                { l: 'Private Sale', to: '/shop?flag=sale' },
              ],
            },
            {
              h: 'Atelier',
              links: [
                { l: 'Our Story', to: '/about' },
                { l: 'Contact Concierge', to: '/contact' },
                { l: 'FAQ', to: '/faq' },
                { l: 'Craftsmanship', to: '/about' },
              ],
            },
            {
              h: 'Client Care',
              links: [
                { l: 'Shipping & Returns', to: '/shipping-returns' },
                { l: 'Size & Fit Guide', to: '/faq' },
                { l: 'Privacy Policy', to: '/privacy' },
                { l: 'Terms of Service', to: '/terms' },
                { l: 'Track Order', to: '/account/orders' },
              ],
            },
          ].map((col) => (
            <div className="footer-col" key={col.h}>
              <h4>{col.h}</h4>
              {col.links.map((l) => (
                <Link key={l.l} to={l.to}>
                  {l.l}
                </Link>
              ))}
            </div>
          ))}
          <div className="footer-col">
            <h4>The Private List</h4>
            <p className="muted small" style={{ marginBottom: 16 }}>
              Receive early access to seasonal drops and use code <b>BASE10</b> for 10% off.
            </p>
            <form className="nl" onSubmit={subscribe} noValidate>
              <input
                className="input"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setNlErr('');
                }}
              />
              <button className="btn btn-primary" type="submit">
                Join
              </button>
            </form>
            {nlErr && (
              <p className="err-text" style={{ marginTop: 8 }}>
                {nlErr}
              </p>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {storeSettings.storeName || 'BASE - بيز'}. All rights reserved.</span>
          <span>Visa · Mastercard · Amex · PayPal · Apple Pay</span>
        </div>
      </div>
    </footer>
  );
}

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQty,
    removeFromCart,
    subtotal,
    freeShipping,
    freeShippingProgress,
    threshold,
    clearCart,
    appliedCoupon,
    computeDiscount,
  } = useStore();
  useScrollLock(cartOpen);
  useEscape(() => setCartOpen(false), cartOpen);
  const sub = subtotal();
  const discount = computeDiscount(sub);

  return (
    <>
      <div className={`drawer-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen} aria-label="Shopping Bag">
        <div className="drawer-head">
          <h3 className="drawer-title">Your Bag</h3>
          <div className="flex-center">
            {cart.length > 0 && (
              <button className="cart-del" onClick={clearCart} style={{ marginRight: 10 }}>
                Clear
              </button>
            )}
            <button className="drawer-close" onClick={() => setCartOpen(false)} aria-label="Close bag">
              <IconClose size={16} />
            </button>
          </div>
        </div>
        <div className="drawer-body">
          <div className="fsl-progress">
            <i style={{ width: `${Math.round(freeShippingProgress * 100)}%` }} />
          </div>
          <p className="muted small mb-2" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {freeShipping ? (
              <>
                <IconCheck size={14} /> Complimentary shipping unlocked
              </>
            ) : (
              `Add ${money(threshold - sub)} more for complimentary shipping`
            )}
          </p>
          {cart.length === 0 ? (
            <div className="empty" style={{ padding: '56px 0' }}>
              <div className="empty-ico">
                <IconBag size={34} />
              </div>
              <h3 className="empty-title">Your bag is empty</h3>
              <p className="empty-sub">Explore our signature essentials and tailored outerwear.</p>
              <Button to="/shop" onClick={() => setCartOpen(false)}>
                Shop New In
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cd-row" key={item.key}>
                <Link to={`/product/${item.slug}`} onClick={() => setCartOpen(false)}>
                  <img className="cd-img" src={item.image} alt={item.name} />
                </Link>
                <div>
                  <Link to={`/product/${item.slug}`} className="cd-name" onClick={() => setCartOpen(false)}>
                    {item.name}
                  </Link>
                  <div className="cd-var">
                    {item.color} / {item.size}
                  </div>
                  <div className="cd-actions">
                    <Qty small value={item.qty} onChange={(q) => updateQty(item.key, q)} />
                    <button className="cart-del" onClick={() => removeFromCart(item.key)}>
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cd-price">{money(item.price * item.qty)}</div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            {appliedCoupon && discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--nm-green)' }}>
                <span>Code {appliedCoupon.code}</span>
                <b>−{money(discount)}</b>
              </div>
            )}
            <div className="summary-total" style={{ borderTop: 0, paddingTop: 0, marginTop: 0 }}>
              <span>Subtotal</span>
              <span>{money(Math.max(sub - discount, 0))}</span>
            </div>
            <Button to="/checkout" variant="primary" block className="mt-2" onClick={() => setCartOpen(false)}>
              Checkout <IconArrowRight size={14} />
            </Button>
            <Button to="/cart" variant="ghost" block className="mt-1" onClick={() => setCartOpen(false)}>
              View bag
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}

export default Header;
