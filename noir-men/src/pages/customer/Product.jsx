import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Gallery, Swatches, SizeSelector, ProductGrid, WishlistButton } from '../../components/product/ProductBits';
import { Button, Accordion, Rating, Breadcrumb, Modal } from '../../components/ui/UI';
import { IconRuler, IconTruck } from '../../components/ui/Icons';
import { money, discountPct, slugify, formatDate } from '../../utils/helpers';

const SIZE_CHART = {
  tops: {
    headers: ['Size', 'Chest', 'Shoulder', 'Length'],
    rows: [
      ['XS', [96, 37.8], [45, 17.7], [67, 26.4]],
      ['S', [102, 40.2], [47, 18.5], [69, 27.2]],
      ['M', [108, 42.5], [49, 19.3], [71, 28.0]],
      ['L', [114, 44.9], [51, 20.1], [73, 28.7]],
      ['XL', [120, 47.2], [53, 20.9], [75, 29.5]],
      ['XXL', [126, 49.6], [55, 21.7], [77, 30.3]],
    ],
  },
  bottoms: {
    headers: ['Waist', 'Waist Width', 'Inseam', 'Hem'],
    rows: [
      ['28', [74, 29.1], [79, 31.1], [19, 7.5]],
      ['30', [79, 31.1], [80, 31.5], [19.5, 7.7]],
      ['32', [84, 33.1], [81, 31.9], [20, 7.9]],
      ['34', [89, 35.0], [82, 32.3], [20.5, 8.1]],
      ['36', [94, 37.0], [82, 32.3], [21, 8.3]],
    ],
  },
  footwear: {
    headers: ['EU', 'UK', 'US', 'Foot Length'],
    rows: [
      ['40', '6', '7', [25.4, 10.0]],
      ['41', '7', '8', [26.0, 10.2]],
      ['42', '8', '9', [26.7, 10.5]],
      ['43', '9', '10', [27.3, 10.7]],
      ['44', '10', '11', [28.0, 11.0]],
      ['45', '11', '12', [28.7, 11.3]],
    ],
  },
};

export default function ProductPage() {
  const { slug } = useParams();
  const { products, getProductBySlug, reviews, addReview, addToCart, recordRecent, notify, threshold, customer } = useStore();
  const product = getProductBySlug(slug);

  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [unit, setUnit] = useState('cm');

  const [revForm, setRevForm] = useState({ author: customer?.name || '', rating: 5, title: '', body: '' });
  const [revErr, setRevErr] = useState('');

  useEffect(() => {
    setColor(product?.colors?.[0] || '');
    setSize('');
    setQty(1);
    if (product) recordRecent(product.slug);
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!product) {
    return (
      <div className="container empty">
        <h3 className="empty-title">Piece not found</h3>
        <p className="empty-sub">This item may have sold out or moved from the archive.</p>
        <Button to="/shop">Back to shop</Button>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);
  const approvedReviews = reviews.filter((r) => r.product === product.slug && r.status === 'Approved');
  const avgRating = approvedReviews.length
    ? approvedReviews.reduce((s, r) => s + r.rating, 0) / approvedReviews.length
    : 4.9;
  const pct = discountPct(product.price, product.compareAt);
  const stockLabel =
    product.stock === 0 ? 'Sold out' : product.stock < 10 ? `Low stock — only ${product.stock} left` : 'In stock · Ready to ship';
  const stockCls = product.stock === 0 ? 'out' : product.stock < 10 ? 'low' : 'in';

  const submit = () => {
    if (!color) return notify('Please select a color', 'muted');
    if (!size) return notify('Please select a size', 'muted');
    addToCart(product.slug, color, size, qty);
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!revForm.author.trim()) return setRevErr('Enter your name.');
    if (!revForm.title.trim() || !revForm.body.trim()) return setRevErr('Add a headline and review text.');
    setRevErr('');
    addReview(product.slug, revForm);
    setRevForm({ author: customer?.name || '', rating: 5, title: '', body: '' });
  };

  const chartKey =
    product.category === 'Sneakers'
      ? 'footwear'
      : ['Jeans', 'Trousers'].includes(product.category) && product.sizes.includes('32')
      ? 'bottoms'
      : 'tops';
  const chart = SIZE_CHART[chartKey];

  return (
    <div className="container">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: product.category, to: `/category/${slugify(product.category)}` },
          { label: product.name },
        ]}
      />
      <section className="pd-grid" style={{ padding: '24px 0 72px' }}>
        <Gallery product={product} />
        <div className="pd-info">
          <span className="pd-cat">{product.category}</span>
          <h1 className="pd-title">{product.name}</h1>
          <Rating value={avgRating} count={approvedReviews.length || 14} />
          <div className="pd-price">
            <strong className={product.isSale ? 'err-text' : ''}>{money(product.price)}</strong>
            {product.compareAt > 0 && <span className="cmp">{money(product.compareAt)}</span>}
            {pct > 0 && <span className="badge badge-sale">Save {pct}%</span>}
          </div>
          <div className={`pd-stock ${stockCls}`}>● {stockLabel}</div>
          <p className="pd-blurb">{product.blurb}</p>

          <div className="pd-section">
            <div className="pd-section-label">
              Color — {color || 'select'}
              {color && (
                <button type="button" className="btn btn-text" style={{ marginLeft: 10 }} onClick={() => setColor('')}>
                  Clear
                </button>
              )}
            </div>
            <Swatches colors={product.colors} value={color} onChange={setColor} required />
          </div>

          <div className="pd-section">
            <div className="flex-between pd-section-label">
              <span>Size — {size || 'select'}</span>
              <button
                type="button"
                className="btn btn-text"
                onClick={() => setShowSizeGuide(true)}
              >
                <IconRuler size={13} /> Size guide
              </button>
            </div>
            <SizeSelector sizes={product.sizes} value={size} onChange={setSize} required />
          </div>

          <div className="pd-actions">
            <QtyStepper value={qty} onChange={setQty} />
            <Button
              variant="primary"
              size="lg"
              onClick={submit}
              disabled={product.stock === 0}
              style={{ flex: 1 }}
            >
              {product.stock === 0 ? 'Sold out' : `Add to bag — ${money(product.price * qty)}`}
            </Button>
            <WishlistButton slug={product.slug} />
          </div>

          <div className="notice notice-info mt-2">
            <IconTruck size={18} />
            <span>
              Complimentary shipping over {money(threshold)} · 30-day exchanges · Dispatched within 24h
            </span>
          </div>

          <div className="pd-meta mt-3">
            <div><b>SKU —</b> {product.sku}</div>
            <div><b>Fabric —</b> {product.fabric} ({product.weight})</div>
            <div><b>Silhouette —</b> {product.fit}</div>
            <div><b>Care —</b> {product.care}</div>
            <div>
              <b>Category —</b>{' '}
              <Link to={`/category/${slugify(product.category)}`} style={{ textDecoration: 'underline' }}>
                {product.category}
              </Link>
            </div>
          </div>

          <Accordion
            className="mt-3"
            items={[
              {
                q: 'Shipping & Delivery',
                a: 'Orders placed before 3pm dispatch same business day. Standard delivery takes 3–5 business days; DHL Express takes 1–2 business days.',
              },
              {
                q: 'Returns & Exchanges',
                a: 'Unworn garments in original packaging may be returned within 30 days using our prepaid return courier. Size exchanges ship immediately.',
              },
              {
                q: 'Garment Provenance & Care',
                a: `${product.fabric} (${product.weight}). ${product.care}. Covered by our Atelier seam & hardware warranty.`,
              },
            ]}
          />
        </div>
      </section>

      {/* ---- REVIEWS & WRITE REVIEW ---- */}
      <section className="section-tight reviews-section">
        <div className="section-head" style={{ marginBottom: 32 }}>
          <div>
            <div className="sec-kicker">Verified Feedback</div>
            <h2 className="sec-title" style={{ fontSize: 32 }}>Client Reviews</h2>
          </div>
          <div className="reviews-head-meta">
            <Rating value={approvedReviews.length ? avgRating : 0} />
            <span className="muted small">
              {approvedReviews.length
                ? `${avgRating.toFixed(1)} average · ${approvedReviews.length} ${approvedReviews.length === 1 ? 'review' : 'reviews'}`
                : 'No reviews yet'}
            </span>
          </div>
        </div>

        <div className="reviews-grid">
          <div className="reviews-col">
            <div className="reviews-summary">
              <div className="reviews-score-box">
                <div className="reviews-score">
                  {approvedReviews.length ? avgRating.toFixed(1) : '—'}
                </div>
                <Rating value={approvedReviews.length ? avgRating : 0} />
                <span className="faint small">
                  {approvedReviews.length
                    ? `Based on ${approvedReviews.length} verified ${approvedReviews.length === 1 ? 'review' : 'reviews'}`
                    : 'Awaiting first review'}
                </span>
              </div>

              <div className="reviews-bars" aria-label="Rating breakdown">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = approvedReviews.filter((r) => Math.round(r.rating) === star).length;
                  const pctBar = approvedReviews.length ? Math.round((count / approvedReviews.length) * 100) : 0;
                  return (
                    <div className="rbar-row" key={star}>
                      <span className="rbar-lbl">{star} ★</span>
                      <div className="rbar-track">
                        <div className="rbar-fill" style={{ width: `${pctBar}%` }} />
                      </div>
                      <span className="rbar-cnt">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {approvedReviews.length === 0 ? (
              <div className="reviews-empty">
                <div className="reviews-empty-title">Be the first to review {product.name}</div>
                <p className="muted small">
                  Share your thoughts on sizing, fabric weight, and drape to help other clients choose their fit.
                </p>
              </div>
            ) : (
              <div className="reviews-list">
                {approvedReviews.map((r) => {
                  const initials = (r.author || 'C')
                    .split(' ')
                    .filter(Boolean)
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <article className="review-card" key={r.id}>
                      <div className="review-head">
                        <div className="review-author-wrap">
                          <span className="review-avatar" aria-hidden="true">{initials}</span>
                          <div>
                            <div className="flex-center" style={{ gap: 8, flexWrap: 'wrap' }}>
                              <span className="review-author">{r.author}</span>
                              <span className="review-verified">Verified Client</span>
                            </div>
                            <div className="review-date">{formatDate(r.date)}</div>
                          </div>
                        </div>
                        <Rating value={r.rating} />
                      </div>
                      <h4 className="review-title">{r.title}</h4>
                      <p className="review-body">{r.body}</p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <form className="card review-form-card" onSubmit={submitReview} noValidate>
            <div className="review-form-head">
              <h3 className="panel-title" style={{ fontSize: 22, marginBottom: 4 }}>Write a review</h3>
              <p className="muted small">Tell us how this piece fits and feels.</p>
            </div>
            <div className="field">
              <label className="field-label">Rating</label>
              <div className="review-stars-row">
                <div className="flex-center" style={{ gap: 6 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`review-star-btn ${n <= revForm.rating ? 'on' : ''}`}
                      onClick={() => setRevForm({ ...revForm, rating: n })}
                      aria-label={`${n} stars`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <span className="faint small">{revForm.rating} / 5</span>
              </div>
            </div>
            <div className="review-form-row">
              <div className="field">
                <label className="field-label">Your name</label>
                <input
                  className="input"
                  value={revForm.author}
                  onChange={(e) => setRevForm({ ...revForm, author: e.target.value })}
                  placeholder="Karim A."
                />
              </div>
              <div className="field">
                <label className="field-label">Headline</label>
                <input
                  className="input"
                  value={revForm.title}
                  onChange={(e) => setRevForm({ ...revForm, title: e.target.value })}
                  placeholder="Impressive weight and drape"
                />
              </div>
            </div>
            <div className="field">
              <label className="field-label">Review</label>
              <textarea
                className="textarea"
                style={{ minHeight: 108 }}
                value={revForm.body}
                onChange={(e) => setRevForm({ ...revForm, body: e.target.value })}
                placeholder="Share notes on fit, fabric feel, and sizing…"
              />
            </div>
            {revErr && <p className="err-text mb-2">{revErr}</p>}
            <Button type="submit" variant="primary" block>
              Submit review
            </Button>
          </form>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section container" style={{ paddingTop: 28, paddingLeft: 0, paddingRight: 0 }}>
          <div className="section-head">
            <h2 className="sec-title" style={{ fontSize: 32 }}>You may also like</h2>
            <Link to={`/category/${slugify(product.category)}`} className="sec-link">
              View all {product.category}
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}

      {/* ---- SIZE GUIDE MODAL ---- */}
      <Modal open={showSizeGuide} onClose={() => setShowSizeGuide(false)} title="Atelier Size Guide" size="md">
        <div className="flex-between mb-2">
          <p className="muted small">Garment measurements for {product.category} ({product.fit}).</p>
          <div className="segment">
            <button type="button" className={unit === 'cm' ? 'on' : ''} onClick={() => setUnit('cm')}>CM</button>
            <button type="button" className={unit === 'in' ? 'on' : ''} onClick={() => setUnit('in')}>IN</button>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                {chart.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>
                      {i === 0 ? (
                        <b>{cell}</b>
                      ) : Array.isArray(cell) ? (
                        `${unit === 'cm' ? cell[0] : cell[1]} ${unit}`
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="notice notice-info mt-3">
          <span>Model is 186cm (6'1") wearing size M / 32. If between sizes, choose your normal size for a relaxed drape.</span>
        </div>
      </Modal>
    </div>
  );
}

function QtyStepper({ value, onChange }) {
  return (
    <div className="qty" style={{ height: 50 }}>
      <button type="button" className="qty-btn" style={{ height: 48 }} onClick={() => onChange(Math.max(1, value - 1))}>
        −
      </button>
      <span className="qty-num">{value}</span>
      <button type="button" className="qty-btn" style={{ height: 48 }} onClick={() => onChange(Math.min(10, value + 1))}>
        +
      </button>
    </div>
  );
}
