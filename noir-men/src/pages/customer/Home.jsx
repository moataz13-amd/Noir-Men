import { useState } from 'react';
import { Link } from 'react-router-dom';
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
    { name: 'Tees', path: 't-shirts', cat: 'T-Shirts' },
    { name: 'Shirts', path: 'shirts', cat: 'Shirts' },
    { name: 'Knitwear', path: 'knitwear', cat: 'Knitwear' },
    { name: 'Jackets', path: 'jackets', cat: 'Jackets' },
    { name: 'Trousers', path: 'trousers', cat: 'Trousers' },
    { name: 'Sneakers', path: 'sneakers', cat: 'Sneakers' },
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
    notify('Welcome to the NOIR Private List — check inbox for NOIR10');
    setCtaEmail('');
  };

  return (
    <>
      {/* ---- HERO ---- */}
      <section className="hero">
        <div className="hero-bg">
          <img src={IMG('1519085360753-af0119f7cbe7', 2000)} alt="NOIR MEN — tailored overcoat" />
        </div>
        <div className="container hero-inner">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="hero-kicker">
                Fall / Winter 26 &nbsp;·&nbsp; <b>The Uniform</b>
              </span>
              <h1 className="hero-title">
                Quiet tailoring,<br />
                built for <em>permanence.</em>
              </h1>
              <p className="hero-sub">
                480gsm organic loopback, Italian calfskin, and double-faced wool. Outerwear and daily layers engineered without excess.
              </p>
              <div className="hero-actions">
                <Button to="/shop?flag=new" variant="white">
                  Shop New In <IconArrowRight size={14} />
                </Button>
                <Button to="/category/jackets" variant="inv">
                  Explore Outerwear
                </Button>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <b>{products.length}+</b>
                  <span>Atelier pieces</span>
                </div>
                <div className="hero-stat">
                  <b>480 GSM</b>
                  <span>Loopback cotton</span>
                </div>
                <div className="hero-stat">
                  <b>30 Days</b>
                  <span>Free returns</span>
                </div>
              </div>
            </div>

            {jackets && (
              <Link to={`/product/${jackets.slug}`} className="hero-look-card">
                <img src={jackets.img} alt={jackets.name} />
                <div className="hero-look-info">
                  <span className="hero-look-tag">Editorial Pick</span>
                  <b>{jackets.name}</b>
                  <small>{money(jackets.price)} · Inspect piece →</small>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ---- CATEGORY STRIP ---- */}
      <section className="section-tight container">
        <div className="cat-strip">
          {categoryCards.map((c) => {
            const matches = products.filter((pp) => pp.category === c.cat);
            const p = matches[0];
            return (
              <Link key={c.path} to={`/category/${c.path}`} className="cat-cell">
                {p && <img src={p.img} alt={c.name} loading="lazy" />}
                <div className="cat-cell-cap">
                  <b>{c.name}</b>
                  <small>{matches.length}</small>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---- MARQUEE ---- */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>
              Fall / Winter 26 <i>✦</i> Complimentary Shipping over {money(threshold)} <i>✦</i> 30-Day Returns <i>✦</i> 480gsm Loopback Terry <i>✦</i> Geelong Merino <i>✦</i> Use Code NOIR10 <i>✦</i> &nbsp;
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
              From the full-length car coat to the matte-hardware nylon bomber, every NOIR piece shares one obsession:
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
          <h2 className="cta-title">Join the NOIR List</h2>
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
