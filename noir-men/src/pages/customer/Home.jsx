import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { IMG } from '../../data/catalog';
import { ProductGrid } from '../../components/product/ProductBits';
import { Button } from '../../components/ui/UI';
import { IconArrowRight, IconRefresh, IconShield, IconSpark, IconTruck } from '../../components/ui/Icons';
import { isEmail, money } from '../../utils/helpers';

const LOOKBOOK_SLUGS = [
  'wool-car-coat',
  'merino-crew-knit',
  'tailored-black-trousers',
  'court-low-sneaker',
];

export default function Home() {
  const { products, recent, getProductBySlug, addToCart, threshold, notify } = useStore();
  const [ctaEmail, setCtaEmail] = useState('');

  const recentProducts = recent.map(getProductBySlug).filter(Boolean);
  const bestSellers = products.filter((p) => p.isBest).slice(0, 8);
  const newDrops = products.filter((p) => p.isNew).slice(0, 8);
  const jackets = getProductBySlug('premium-bomber-jacket');
  const knit = getProductBySlug('merino-crew-knit');
  const lookItems = LOOKBOOK_SLUGS.map(getProductBySlug).filter(Boolean);
  const lookTotal = lookItems.reduce((s, p) => s + p.price, 0);

  const categoryCards = [
    { name: 'Tees', path: 't-shirts', cat: 'T-Shirts', img: getProductBySlug('heavyweight-black-tee')?.img },
    { name: 'Shirts', path: 'shirts', cat: 'Shirts', img: getProductBySlug('essential-oxford-shirt')?.img },
    { name: 'Knitwear', path: 'knitwear', cat: 'Knitwear', img: getProductBySlug('heavyweight-hoodie')?.img },
    { name: 'Jackets', path: 'jackets', cat: 'Jackets', img: getProductBySlug('biker-leather-jacket')?.img },
    { name: 'Trousers', path: 'trousers', cat: 'Trousers', img: getProductBySlug('pleated-chino-trouser')?.img },
    { name: 'Sneakers', path: 'sneakers', cat: 'Sneakers', img: getProductBySlug('runner-2-sneaker')?.img },
  ];

  const addLook = () => {
    lookItems.forEach((item) => {
      if (item.stock > 0) addToCart(item.slug, item.colors[0], item.sizes[Math.min(2, item.sizes.length - 1)], 1);
    });
  };

  const joinPrivateList = (e) => {
    e.preventDefault();
    if (!isEmail(ctaEmail)) {
      notify('Please enter a valid email address', 'muted');
      return;
    }
    notify('Welcome to the BASE Private List — check inbox for BASE10');
    setCtaEmail('');
  };

  return (
    <>
      {/* ---- HERO ---- */}
      <section className="hero">
        <div className="hero-bg">
          <img src={`${import.meta.env.BASE_URL}images/hero-base.jpg?v=2`} alt="BASE - بيز — Define Your Base" />
        </div>
        <div className="container hero-inner">
          <div className="hero-center">
            <h1 className="hero-title">
              Define<br />
              Your Base
            </h1>
            <div className="hero-sub-row">
              <svg className="hero-burst" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
                <path
                  fill="#c8f23a"
                  d="M16 1l2.7 8.4 7.7-4.4-4.4 7.7L31 16l-8.4 2.7 4.4 7.7-7.7-4.4L16 31l-2.7-8.4-7.7 4.4 4.4-7.7L1 16l8.4-2.7-4.4-7.7 7.7 4.4Z"
                />
              </svg>
              <p className="hero-sub">
                Timeless essentials designed<br />
                to adapt, layer, and last
              </p>
            </div>
          </div>
        </div>
        <Link to="/shop?flag=new" className="hero-seal" aria-label="Shop New Arrivals">
          <svg className="hero-seal-ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="base-seal-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
            </defs>
            <text>
              <textPath href="#base-seal-circle" startOffset="0%">
                DEFINE YOUR BASE · KEEP THE ESSENCE ·
              </textPath>
            </text>
          </svg>
          <svg className="hero-seal-star" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path fill="currentColor" d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z" />
          </svg>
        </Link>
      </section>

      {/* ---- CATEGORY STRIP ---- */}
      <section className="section-tight container" style={{ paddingTop: 84 }}>
        <div className="section-head" style={{ marginBottom: 28 }}>
          <div>
            <div className="sec-kicker">Curated Departments</div>
            <h2 className="sec-title" style={{ fontSize: 32 }}>Shop by Category</h2>
          </div>
          <Link to="/shop" className="sec-link">
            Explore all <IconArrowRight size={14} />
          </Link>
        </div>
        <div className="cat-strip">
          {categoryCards.map((c, idx) => {
            const matches = products.filter((pp) => pp.category === c.cat);
            const imgSrc = c.img || matches[0]?.img;
            return (
              <CategorySlideCard
                key={c.path}
                cat={c}
                idx={idx}
                imgSrc={imgSrc}
                count={matches.length}
              />
            );
          })}
        </div>
      </section>

      {/* ---- MARQUEE ---- */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>
              Fall / Winter 26 <i>✦</i> Complimentary Shipping over {money(threshold)} <i>✦</i> 30-Day Returns <i>✦</i> 480gsm Loopback Terry <i>✦</i> Geelong Merino <i>✦</i> Use Code BASE10 <i>✦</i> &nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ---- BEST SELLERS ---- */}
      <section className="section container">
        <div className="section-head">
          <div>
            <div className="sec-kicker">Signature Archive</div>
            <h2 className="sec-title">Best Sellers</h2>
            <p className="sec-sub">The foundational silhouettes our clients return to season after season.</p>
          </div>
          <Link to="/shop?flag=best" className="sec-link">
            View all <IconArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      {/* ---- LOOKBOOK: SHOP THE UNIFORM ---- */}
      <section className="section lookbook-band">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="sec-kicker">Lookbook 01 · City Tailoring</div>
              <h2 className="sec-title">Shop the complete uniform</h2>
            </div>
            <Button variant="primary" onClick={addLook}>
              Add full look — {money(lookTotal)}
            </Button>
          </div>
          <div className="lookbook-grid">
            <div className="lookbook-hero">
              <img src={IMG('1594938291221-94f18cbb5660', 1200)} alt="Tailored wool overcoat lookbook" loading="lazy" />
              <div className="lookbook-caption">
                <div>
                  <div className="sec-kicker" style={{ marginBottom: 4 }}>Featured Look</div>
                  <b style={{ fontSize: 16 }}>Double-Faced Wool & Merino</b>
                </div>
                <Link to="/product/wool-car-coat" className="btn-text">
                  Inspect Coat
                </Link>
              </div>
            </div>
            <div className="lookbook-items">
              {lookItems.map((item) => (
                <div className="lookbook-row" key={item.slug}>
                  <Link to={`/product/${item.slug}`} className="lookbook-thumb">
                    <img src={item.img} alt={item.name} loading="lazy" />
                  </Link>
                  <div className="lookbook-body">
                    <div className="lookbook-meta">
                      <div className="pcard-cat">{item.category}</div>
                      <Link to={`/product/${item.slug}`} className="lookbook-title">
                        {item.name}
                      </Link>
                      <div className="lookbook-fabric muted small">{item.fabric}</div>
                    </div>
                    <div className="lookbook-foot">
                      <span className="lookbook-price">{money(item.price)}</span>
                      <button
                        type="button"
                        className="btn-text"
                        onClick={() => addToCart(item.slug, item.colors[0], item.sizes[Math.min(2, item.sizes.length - 1)], 1)}
                      >
                        Quick add +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- EDITORIAL SPLIT ---- */}
      <section className="section container">
        <div className="ed-grid">
          <div className="ed-media">
            <img src={jackets?.img} alt="Outerwear" loading="lazy" />
          </div>
          <div className="ed-info">
            <div className="kicker">The Daily Layer</div>
            <h2 className="ed-title">Outerwear that earns its place in your wardrobe.</h2>
            <p className="ed-body">
              From the full-length car coat to the matte-hardware nylon bomber, every BASE piece shares one obsession:
              fabric density, clean seam construction, and a silhouette that drapes effortlessly.
            </p>
            <Button to="/category/jackets" variant="ghost">
              Shop Outerwear <IconArrowRight size={14} />
            </Button>
          </div>
        </div>
      </section>

      {/* ---- ATELIER CRAFTSMANSHIP PILLARS ---- */}
      <section className="section-tight container">
        <div className="section-head" style={{ marginBottom: 28 }}>
          <div>
            <div className="sec-kicker">Material Provenance</div>
            <h2 className="sec-title">Built from the fiber up</h2>
          </div>
          <Link to="/about" className="sec-link">
            Our Atelier <IconArrowRight size={14} />
          </Link>
        </div>
        <div className="atelier-grid">
          {[
            { n: '01', t: '480gsm Loopback', d: 'Custom-milled organic cotton terry brushed for structure without bulk.' },
            { n: '02', t: 'Geelong Merino', d: 'Extra-fine virgin wool spun for natural thermoregulation and zero pilling.' },
            { n: '03', t: '13oz Selvedge', d: 'Shuttle-loomed raw indigo denim engineered to mold cleanly over years.' },
            { n: '04', t: 'Matte Hardware', d: 'Custom-dyed corozo nut buttons and gunmetal YKK Excella zippers.' },
          ].map((item) => (
            <div className="atelier-card" key={item.n}>
              <span className="atelier-num">{item.n}</span>
              <span className="atelier-name">{item.t}</span>
              <p className="atelier-desc">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- NEW ARRIVALS ---- */}
      <section className="section" style={{ background: 'var(--nm-soft)', borderTop: '1px solid var(--nm-line)', borderBottom: '1px solid var(--nm-line)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="sec-kicker">Just Landed</div>
              <h2 className="sec-title">New Arrivals</h2>
            </div>
            <Link to="/shop?flag=new" className="sec-link">
              Shop the drop <IconArrowRight size={14} />
            </Link>
          </div>
          <ProductGrid products={newDrops} />
        </div>
      </section>

      {/* ---- EDITORIAL 2 ---- */}
      <section className="section container ed-grid">
        <div className="ed-info">
          <div className="kicker">Softness by design</div>
          <h2 className="ed-title">Knitwear, done heavy.</h2>
          <p className="ed-body">
            Extra-fine geelong merino and 480gsm loopback terry. Fully fashioned, meticulously linked,
            and balanced for layered city warmth.
          </p>
          <Button to="/category/knitwear" variant="ghost">
            Shop Knitwear <IconArrowRight size={14} />
          </Button>
        </div>
        <div className="ed-media">
          <img src={knit?.img} alt="Knitwear" loading="lazy" />
        </div>
      </section>

      {/* ---- FEATURES ---- */}
      <section className="section-tight container">
        <div className="feats">
          {[
            { i: <IconTruck />, t: 'Complimentary Shipping', s: `On all orders over ${money(threshold)}` },
            { i: <IconRefresh />, t: '30-Day Returns', s: 'Prepaid labels & instant exchanges' },
            { i: <IconSpark />, t: 'Audited Ateliers', s: 'OEKO-TEX certified natural fibers' },
            { i: <IconShield />, t: 'Lifetime Repair', s: 'Hardware & seam guarantee' },
          ].map((f) => (
            <div className="feat" key={f.t}>
              <span className="feat-icon">{f.i}</span>
              <span className="feat-title">{f.t}</span>
              <span className="feat-sub">{f.s}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="cta-band">
        <div className="container">
          <div className="sec-kicker">Private Access</div>
          <h2 className="cta-title">Join the BASE List</h2>
          <p className="cta-sub">
            Receive private early access to limited seasonal drops, restocks, and atelier notes.
          </p>
          <form className="cta-form" onSubmit={joinPrivateList} noValidate>
            <input
              type="email"
              className="input"
              placeholder="Enter your email address"
              value={ctaEmail}
              onChange={(e) => setCtaEmail(e.target.value)}
            />
            <Button type="submit" variant="white">
              Join
            </Button>
          </form>
        </div>
      </section>

      {/* ---- RECENTLY VIEWED ---- */}
      {recentProducts.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <h2 className="sec-title" style={{ fontSize: 32 }}>Recently viewed</h2>
            <Link to="/shop" className="sec-link">
              Continue browsing <IconArrowRight size={14} />
            </Link>
          </div>
          <ProductGrid products={recentProducts.slice(0, 4)} />
        </section>
      )}
    </>
  );
}

function CategorySlideCard({ cat, idx, imgSrc, count }) {
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, max: 0, moved: false });
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [nudge, setNudge] = useState(false);

  const knobSize = 30;
  const pad = 3;

  const getMax = () => {
    const w = trackRef.current?.clientWidth || 0;
    return Math.max(0, w - knobSize - pad * 2);
  };

  const triggerOpen = () => {
    const max = getMax();
    setUnlocked(true);
    setDragging(false);
    setOffset(max);
    window.setTimeout(() => navigate(`/category/${cat.path}`), 150);
  };

  const onPointerDown = (e) => {
    if (unlocked || e.button > 0) return;
    e.preventDefault();
    const max = getMax();
    dragRef.current = { active: true, startX: e.clientX - offset, max, moved: false };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active || unlocked) return;
    const raw = e.clientX - dragRef.current.startX;
    const max = dragRef.current.max;
    const next = Math.max(0, Math.min(max, raw));
    if (next > 5) dragRef.current.moved = true;
    setOffset(next);
    if (max > 0 && next >= max * 0.72) {
      dragRef.current.active = false;
      triggerOpen();
    }
  };

  const endDrag = () => {
    if (!dragRef.current.active || unlocked) return;
    const wasTap = !dragRef.current.moved;
    dragRef.current.active = false;
    setDragging(false);
    setOffset(0);
    if (wasTap) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 360);
    }
  };

  const max = trackRef.current ? Math.max(1, trackRef.current.clientWidth - knobSize - pad * 2) : 100;
  const progress = Math.min(1, offset / max);

  return (
    <article className="cat-cell">
      <Link to={`/category/${cat.path}`} className="cat-cell-media">
        {imgSrc && <img src={imgSrc} alt={cat.name} loading="lazy" />}
        <span className="cat-cell-idx">{String(idx + 1).padStart(2, '0')}</span>
      </Link>
      <div className="cat-cell-cap">
        <div className="cat-cell-meta">
          <Link to={`/category/${cat.path}`} className="cat-cell-name">
            {cat.name}
          </Link>
          <small>{count} {count === 1 ? 'piece' : 'pieces'}</small>
        </div>
        <div
          ref={trackRef}
          className={`cat-slider ${dragging ? 'dragging' : ''} ${unlocked ? 'unlocked' : ''} ${nudge ? 'nudge' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="cat-slider-fill" style={{ width: offset > 0 ? `${offset + knobSize + pad}px` : 0 }} />
          <span
            className="cat-slider-hint"
            style={{
              opacity: unlocked ? 1 : Math.max(0, 1 - progress * 1.7),
              paddingLeft: unlocked ? 0 : 26,
              paddingRight: unlocked ? 28 : 0,
              color: unlocked ? 'var(--nm-ink)' : undefined,
            }}
          >
            {unlocked ? 'Opening…' : 'Slide to open'}
          </span>
          <button
            type="button"
            className="cat-slider-knob"
            style={{ transform: `translateX(${offset}px)` }}
            aria-label={`Slide to open ${cat.name}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
                e.preventDefault();
                triggerOpen();
              }
            }}
          >
            <IconArrowRight size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}
