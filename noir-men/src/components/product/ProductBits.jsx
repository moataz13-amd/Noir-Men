import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { money, discountPct, slugify } from '../../utils/helpers';
import { ProductBadges, Modal } from '../ui/UI';
import { IconEye, IconHeart } from '../ui/Icons';

/* ---------- Wishlist heart ---------- */
export function WishlistButton({ slug, className = '' }) {
  const { wishlist, toggleWishlist } = useStore();
  const on = wishlist.includes(slug);
  return (
    <button
      type="button"
      className={`pwish ${on ? 'on' : ''} ${className}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(slug);
      }}
      aria-label={on ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <IconHeart size={16} filled={on} />
    </button>
  );
}

/* ---------- Color palette ---------- */
export const SWATCH_COLORS = {
  Black: '#0c0c0b',
  White: '#f4f4f2',
  Ivory: '#f6f1e7',
  Natural: '#e7dfcf',
  Stone: '#d6d2c7',
  Sand: '#d8c8a8',
  Khaki: '#bcb088',
  Oat: '#d6caa8',
  'Sky Blue': '#b7c8d8',
  Navy: '#28324a',
  Indigo: '#33415c',
  'Indigo Wash': '#5d6b8c',
  Brown: '#5a4331',
  Camel: '#a87f4a',
  Olive: '#5a5f3e',
  Charcoal: '#3a3a38',
  Grey: '#9a9a94',
  'Black/White': 'linear-gradient(135deg, #0c0c0b 50%, #f4f4f2 50%)',
  'Dark Grey': '#55554f',
  Bordeaux: '#5a1f2e',
};
export const COLOR_HEX = (c) => SWATCH_COLORS[c] || '#0c0c0b';

/* ---------- Product card ---------- */
export function ProductCard({ product, list }) {
  const { addToCart, openQuickView } = useStore();
  const altImg = product.gallery?.[1] || product.gallery?.[0] || product.img;
  const pct = discountPct(product.price, product.compareAt);

  return (
    <article className={`pcard ${list ? 'plist' : ''}`}>
      <div className="pcard-media">
        <Link to={`/product/${product.slug}`}>
          <img src={product.img} alt={product.name} loading="lazy" />
          <img className="pcard-img-alt" src={altImg} alt="" loading="lazy" />
        </Link>
        <ProductBadges product={product} />
        <div className="pcard-actions-top">
          <WishlistButton slug={product.slug} />
          <button
            type="button"
            className="pwish pcard-eye"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product.slug);
            }}
            aria-label={`Quick view ${product.name}`}
            title="Quick view"
          >
            <IconEye size={16} />
          </button>
        </div>

        <div className="pcard-quick-bar">
          {product.stock === 0 ? (
            <div className="pcard-quick-label" style={{ marginBottom: 0, justifyContent: 'center' }}>
              Sold Out
            </div>
          ) : (
            <>
              <div className="pcard-quick-label">
                <span>Quick Add</span>
                <span>{product.colors[0]}</span>
              </div>
              <div className="pcard-quick-sizes">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="pcard-size-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(product.slug, product.colors[0], s, 1);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="pcard-body">
        <div className="pcard-cat-row">
          <span className="pcard-cat">{product.category}</span>
          <div className="pcard-swatches" aria-hidden>
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c}
                className="pcard-dot"
                style={{ background: COLOR_HEX(c) }}
                title={c}
              />
            ))}
          </div>
        </div>
        <Link to={`/product/${product.slug}`} className="pcard-name">
          {product.name}
        </Link>
        <div className="flex-between" style={{ gap: 10, alignItems: 'baseline' }}>
          <div className="pcard-price">
            <span className={product.isSale ? 'sale' : ''}>{money(product.price)}</span>
            {product.compareAt > 0 && <span className="cmp">{money(product.compareAt)}</span>}
          </div>
          {pct > 0 && <span className="badge badge-sale">−{pct}%</span>}
        </div>
        {product.stock < 10 && product.stock > 0 && (
          <span className="pcard-stock">Only {product.stock} remaining</span>
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ products, cols = 4, emptyAction }) {
  if (!products.length) {
    return (
      <div className="empty">
        <h3 className="empty-title">No pieces match your selection</h3>
        <p className="empty-sub">Try clearing a filter or widening your price ceiling.</p>
        {emptyAction}
      </div>
    );
  }
  return (
    <div className={`grid-products ${cols === 3 ? 'g3' : cols === 2 ? 'g2' : ''}`}>
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

/* ---------- Color & size selectors ---------- */
export function Swatches({ colors, value, onChange, required }) {
  return (
    <div className="swatches">
      {colors.map((c) => {
        const isOn = c === value;
        return (
          <button
            key={c}
            type="button"
            className={`swatch ${isOn ? 'on' : ''} ${required && !value ? 'req' : ''}`}
            style={{ background: COLOR_HEX(c) }}
            title={c}
            aria-label={c}
            onClick={() => onChange(isOn ? '' : c)}
          />
        );
      })}
    </div>
  );
}

export function SizeSelector({ sizes, value, onChange, required }) {
  return (
    <div className="sizes">
      {sizes.map((s) => (
        <button
          key={s}
          type="button"
          className={`size ${s === value ? 'on' : ''} ${required && !value ? 'req' : ''}`}
          onClick={() => onChange(s === value ? '' : s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

/* ---------- Gallery with Lightbox ---------- */
export function Gallery({ product }) {
  const [idx, setIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const imgs = [product.img, ...(product.gallery || [])]
    .filter((v, i, arr) => v && arr.indexOf(v) === i)
    .slice(0, 4);

  useEffect(() => {
    setIdx(0);
  }, [product.slug]);

  return (
    <>
      <div className="pd-gallery">
        <div className="pd-thumbs">
          {imgs.map((src, i) => (
            <button
              key={i}
              type="button"
              className={`pd-thumb ${i === idx ? 'on' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`View angle ${i + 1}`}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div
          className="pd-main"
          onClick={() => setZoomOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setZoomOpen(true)}
          aria-label="Inspect product image"
        >
          <ProductBadges product={product} />
          <img src={imgs[idx]} alt={product.name} />
        </div>
      </div>

      <Modal open={zoomOpen} onClose={() => setZoomOpen(false)} title={product.name} size="lg">
        <div style={{ display: 'grid', gap: 14 }}>
          <img
            src={imgs[idx]}
            alt={product.name}
            style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', background: 'var(--nm-soft)' }}
          />
          {imgs.length > 1 && (
            <div className="flex-center" style={{ justifyContent: 'center' }}>
              {imgs.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`pd-thumb ${i === idx ? 'on' : ''}`}
                  style={{ width: 64, height: 82 }}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

/* ---------- Shop filters ---------- */
const SORTS = [
  { v: 'featured', l: 'Featured' },
  { v: 'price-asc', l: 'Price: Low to High' },
  { v: 'price-desc', l: 'Price: High to Low' },
  { v: 'newest', l: 'Newest' },
  { v: 'name', l: 'Name: A–Z' },
];

export function useFilters() {
  const loc = useLocation();
  const params = new URLSearchParams(loc.search);
  const [cat, setCat] = useState(params.get('cat') || '');
  const [flag, setFlag] = useState(params.get('flag') || '');
  const [size, setSize] = useState('');
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState(params.get('sort') || 'featured');
  const [maxPrice, setMaxPrice] = useState(450);

  return {
    cat, setCat,
    flag, setFlag,
    size, setSize,
    inStock, setInStock,
    sort, setSort,
    maxPrice, setMaxPrice,
  };
}

export function applyFilters(products, { cat, flag, size, inStock, maxPrice, sort }) {
  let out = products;
  if (cat) out = out.filter((p) => slugify(p.category) === slugify(cat));
  if (flag === 'new') out = out.filter((p) => p.isNew);
  if (flag === 'best') out = out.filter((p) => p.isBest);
  if (flag === 'sale') out = out.filter((p) => p.isSale);
  if (size) out = out.filter((p) => p.sizes.includes(size));
  if (inStock) out = out.filter((p) => p.stock > 0);
  out = out.filter((p) => p.price <= maxPrice);

  switch (sort) {
    case 'price-asc':
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case 'name':
      out = [...out].sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'newest':
      out = [...out].sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    default:
      break;
  }
  return out;
}

const FILTER_SIZES = ['XS', 'S', 'M', 'L', 'XL', '30', '32', '34', '42', '43', 'One Size'];

export function FilterPanel({ products, state, open, onReset }) {
  const { cat, setCat, flag, setFlag, size, setSize, inStock, setInStock, maxPrice, setMaxPrice } = state;
  const cats = [...new Set(products.map((p) => p.category))];
  const count = (c) => products.filter((p) => p.category === c).length;
  const navigate = useNavigate();

  const setCatAndQuery = (c) => {
    setCat(c);
    navigate(c ? `/shop?cat=${encodeURIComponent(c)}` : '/shop', { replace: false });
  };

  return (
    <aside className={`filter-panel ${open ? 'open' : ''}`}>
      <div className="filter-group">
        <h5>Category</h5>
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-opt ${slugify(cat) === slugify(c) ? 'on' : ''}`}
            onClick={() => setCatAndQuery(slugify(cat) === slugify(c) ? '' : c)}
          >
            <span>{c}</span> <span className="n">{count(c)}</span>
          </button>
        ))}
      </div>

      <div className="filter-group">
        <h5>Collection</h5>
        {[
          { v: 'new', l: 'New Arrivals' },
          { v: 'best', l: 'Signature Archive' },
          { v: 'sale', l: 'Private Sale' },
        ].map((fItem) => (
          <button
            key={fItem.v}
            type="button"
            className={`filter-opt ${flag === fItem.v ? 'on' : ''}`}
            onClick={() => {
              const next = flag === fItem.v ? '' : fItem.v;
              setFlag(next);
              navigate(next ? `/shop?flag=${next}` : '/shop');
            }}
          >
            <span>{fItem.l}</span>
          </button>
        ))}
      </div>

      <div className="filter-group">
        <h5>Size</h5>
        <div className="flex-center" style={{ flexWrap: 'wrap', gap: 6 }}>
          {FILTER_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${size === s ? 'on' : ''}`}
              style={{ padding: '5px 11px', fontSize: 11 }}
              onClick={() => setSize(size === s ? '' : s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h5>Up to {money(maxPrice)}</h5>
        <input
          type="range"
          className="range-input"
          min={40}
          max={450}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <div className="flex-between faint small" style={{ marginTop: 6 }}>
          <span>{money(40)}</span>
          <span>{money(450)}</span>
        </div>
      </div>

      <div className="filter-group" style={{ borderBottom: 0 }}>
        <label className="check">
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
          <span>In stock only</span>
        </label>
      </div>

      <button
        type="button"
        className="filter-clear"
        onClick={() => {
          onReset();
          navigate('/shop');
        }}
      >
        Clear all filters
      </button>
    </aside>
  );
}

export function SortSelect({ value, onChange }) {
  return (
    <div className="sort">
      <label htmlFor="shop-sort">Sort</label>
      <select
        id="shop-sort"
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: 'auto', padding: '9px 14px' }}
      >
        {SORTS.map((s) => (
          <option key={s.v} value={s.v}>
            {s.l}
          </option>
        ))}
      </select>
    </div>
  );
}
