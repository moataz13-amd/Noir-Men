import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CATEGORY_META } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { applyFilters, useFilters, FilterPanel, SortSelect, ProductGrid } from '../../components/product/ProductBits';
import { Breadcrumb, Pagination } from '../../components/ui/UI';
import { IconClose, IconGrid, IconSliders } from '../../components/ui/Icons';
import { money } from '../../utils/helpers';

const PER_PAGE = 12;

export function ShopPage({ category = '' }) {
  const { products } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const f = useFilters();
  const [sideOpen, setSideOpen] = useState(false);
  const [cols, setCols] = useState(4);
  const [page, setPage] = useState(1);

  const urlCat = category || params.get('cat') || '';
  const urlFlag = params.get('flag') || '';

  useEffect(() => {
    f.setCat(urlCat);
    setPage(1);
  }, [urlCat]);

  useEffect(() => {
    f.setFlag(urlFlag);
    setPage(1);
  }, [urlFlag]);

  const filtered = useMemo(() => applyFilters(products, f), [products, f]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resetAll = () => {
    f.setCat('');
    f.setFlag('');
    f.setSize('');
    f.setInStock(false);
    f.setMaxPrice(450);
    setPage(1);
  };

  const meta = category ? CATEGORY_META[category] : null;
  const pageTitle = meta
    ? meta.name
    : f.flag === 'new'
    ? 'New Arrivals'
    : f.flag === 'best'
    ? 'Signature Archive'
    : f.flag === 'sale'
    ? 'Private Sale'
    : 'Shop All';

  const activeChips = [];
  if (f.cat && !category) activeChips.push({ label: `Category: ${f.cat}`, clear: () => { f.setCat(''); navigate('/shop'); } });
  if (f.flag) activeChips.push({ label: `Collection: ${f.flag}`, clear: () => { f.setFlag(''); navigate('/shop'); } });
  if (f.size) activeChips.push({ label: `Size: ${f.size}`, clear: () => f.setSize('') });
  if (f.inStock) activeChips.push({ label: 'In stock', clear: () => f.setInStock(false) });
  if (f.maxPrice < 450) activeChips.push({ label: `Under ${money(f.maxPrice)}`, clear: () => f.setMaxPrice(450) });

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: meta ? meta.name : pageTitle }]} />
        <div className="page-head" style={{ paddingTop: 8 }}>
          <h1 className="page-title">{pageTitle}</h1>
          <p className="page-sub">
            {meta ? meta.blurb : 'Every NOIR MEN piece, curated by weight, construction, and silhouette.'}
          </p>
        </div>
      </div>

      <section className="section-tight container">
        <div className="shop-top">
          <div className="flex-center">
            <span className="shop-count">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </span>
            <button type="button" className={`chip ${sideOpen ? 'on' : ''}`} onClick={() => setSideOpen(!sideOpen)}>
              <IconSliders size={14} />
              {sideOpen ? 'Hide' : 'Filters'}
            </button>
          </div>
          <div className="flex-center" style={{ gap: 16 }}>
            <div className="segment" aria-label="Grid columns">
              <button type="button" className={cols === 3 ? 'on' : ''} onClick={() => setCols(3)} title="3 columns">
                <IconGrid cols={3} size={14} />
              </button>
              <button type="button" className={cols === 4 ? 'on' : ''} onClick={() => setCols(4)} title="4 columns">
                <IconGrid cols={4} size={14} />
              </button>
            </div>
            <SortSelect value={f.sort} onChange={f.setSort} />
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="active-filters">
            {activeChips.map((c) => (
              <button key={c.label} type="button" className="chip on" onClick={c.clear}>
                <span>{c.label}</span>
                <IconClose size={12} />
              </button>
            ))}
          </div>
        )}

        <div className="filter-layout">
          <FilterPanel products={products} state={f} open={sideOpen} onReset={resetAll} />
          <div>
            <ProductGrid
              products={pageItems}
              cols={cols}
              emptyAction={
                <button type="button" className="btn btn-ghost" onClick={resetAll}>
                  Clear filters
                </button>
              }
            />
            <Pagination
              page={page}
              pages={pages}
              setPage={(p) => {
                setPage(p);
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function CategoryPage() {
  const { category } = useParams();
  return <ShopPage category={category} />;
}

export default ShopPage;
