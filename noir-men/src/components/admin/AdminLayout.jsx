import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import {
  BrandLogo,
  IconArrowLeft,
  IconBag,
  IconClose,
  IconEdit,
  IconHeart,
  IconMenu,
  IconSearch,
  IconShield,
  IconSliders,
  IconSpark,
  IconUser,
} from '../ui/Icons';

const TITLES = {
  '': 'Dashboard',
  analytics: 'Analytics',
  products: 'Products',
  categories: 'Categories',
  inventory: 'Inventory',
  orders: 'Orders',
  customers: 'Customers',
  coupons: 'Coupons',
  reviews: 'Reviews',
  content: 'Content',
  settings: 'Settings',
  users: 'Staff & roles',
};

const NAV = [
  {
    group: 'Overview',
    items: [
      { to: '/admin', label: 'Dashboard', ico: <IconSpark size={15} />, end: true },
      { to: '/admin/analytics', label: 'Analytics', ico: <IconSliders size={15} /> },
    ],
  },
  {
    group: 'Catalog',
    items: [
      { to: '/admin/products', label: 'Products', ico: <IconBag size={15} />, end: true },
      { to: '/admin/categories', label: 'Categories', ico: <IconMenu size={15} /> },
      { to: '/admin/inventory', label: 'Inventory', ico: <IconSearch size={15} /> },
      { to: '/admin/coupons', label: 'Coupons', ico: <IconSpark size={15} /> },
      { to: '/admin/reviews', label: 'Reviews', ico: <IconHeart size={15} /> },
      { to: '/admin/content', label: 'Content', ico: <IconEdit size={15} /> },
    ],
  },
  {
    group: 'Customers',
    items: [
      { to: '/admin/orders', label: 'Orders', ico: <IconBag size={15} />, end: true },
      { to: '/admin/customers', label: 'Customers', ico: <IconUser size={15} /> },
    ],
  },
  {
    group: 'System',
    items: [
      { to: '/admin/settings', label: 'Settings', ico: <IconSliders size={15} /> },
      { to: '/admin/users', label: 'Staff & roles', ico: <IconShield size={15} /> },
    ],
  },
];

export default function AdminLayout() {
  const { cartCount, wishlist, setCartOpen, products, orders, reviews } = useStore();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const seg = location.pathname.replace(/^\/admin\/?/, '');
  const title =
    TITLES[seg] ||
    (seg.startsWith('products')
      ? 'Products'
      : seg.startsWith('orders')
      ? 'Orders'
      : seg.startsWith('customers')
      ? 'Customers'
      : 'Dashboard');

  const pendingReviews = reviews.filter((r) => r.status === 'Pending').length;

  return (
    <div className="admin">
      <aside className={`admin-side ${open ? 'open' : ''}`}>
        <div className="admin-logo" style={{ justifyContent: 'space-between' }}>
          <div className="flex-center" style={{ gap: 12 }}>
            <span className="mark">B</span>
            <span>
              <BrandLogo height={14} />
              <small style={{ marginTop: 4, display: 'block' }}>بيز · Atelier Console</small>
            </span>
          </div>
          <button type="button" className="drawer-close admin-menu-btn" onClick={() => setOpen(false)} aria-label="Close sidebar">
            <IconClose size={16} />
          </button>
        </div>
        <nav className="admin-nav">
          {NAV.map((g) => (
            <div key={g.group}>
              <div className="admin-nav-group">{g.group}</div>
              {g.items.map((it) => (
                <NavLink
                  key={it.label}
                  to={it.to}
                  end={it.end}
                  className={({ isActive }) => `admin-nav-link ${isActive ? 'on' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="ico">{it.ico}</span>
                  {it.label}
                  {it.label === 'Products' && <span className="cnt">{products.length}</span>}
                  {it.label === 'Orders' && <span className="cnt">{orders.length}</span>}
                  {it.label === 'Reviews' && pendingReviews > 0 && <span className="cnt">{pendingReviews}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="admin-foot">
          <Link to="/" className="flex-center" style={{ gap: 6, textDecoration: 'underline' }}>
            <IconArrowLeft size={14} /> View storefront
          </Link>
        </div>
      </aside>
      <div className="admin-main">
        <div className="admin-top">
          <div className="flex-center">
            <button type="button" className="nm-icobtn admin-menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
              <IconMenu size={18} />
            </button>
            <h2>{title}</h2>
          </div>
          <div className="flex">
            <Link to="/wishlist" className="nm-icobtn" aria-label="Wishlist">
              <IconHeart size={18} filled={wishlist.length > 0} />
              {wishlist.length > 0 && <span className="nm-count">{wishlist.length}</span>}
            </Link>
            <button type="button" className="nm-icobtn" onClick={() => setCartOpen(true)} aria-label="Bag">
              <IconBag size={18} />
              {cartCount > 0 && <span className="nm-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="admin-content page-wrap" key={seg}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
