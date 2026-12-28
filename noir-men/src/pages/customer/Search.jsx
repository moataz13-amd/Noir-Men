import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { ProductGrid } from '../../components/product/ProductBits';
import { IconSearch } from '../../components/ui/Icons';

const SUGGESTIONS = ['Bomber', 'Merino', 'Leather', 'Selvedge', 'Oxford', 'Sneaker'];

export default function SearchPage() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t) ||
        p.sku.toLowerCase().includes(t) ||
        p.blurb.toLowerCase().includes(t)
    );
  }, [products, q]);

  const typed = (v) => {
    setQ(v);
    setParams(v.trim() ? { q: v.trim() } : {}, { replace: true });
  };

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">Search</h1>
        <p className="page-sub">Search garments, categories, fabrics, or SKU codes.</p>
      </div>
      <div className="mb-3" style={{ maxWidth: 580 }}>
        <div className="searchbox">
          <span className="searchbox-ico">
            <IconSearch size={17} />
          </span>
          <input
            className="input"
            value={q}
            onChange={(e) => typed(e.target.value)}
            placeholder="Try “bomber”, “merino” or “NM-JK-015”…"
            style={{ padding: '14px 16px 14px 42px', fontSize: 16 }}
          />
        </div>
        {!q.trim() && (
          <div className="search-tags">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="chip" onClick={() => typed(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      {q.trim() ? (
        <section className="section-tight" style={{ paddingTop: 0 }}>
          <p className="muted mb-2">
            {results.length} {results.length === 1 ? 'result' : 'results'} for “{q}”
          </p>
          <ProductGrid products={results} />
        </section>
      ) : (
        <p className="muted" style={{ padding: '30px 0 60px' }}>
          Start typing above or choose a popular keyword to explore the collection.
        </p>
      )}
    </div>
  );
}
