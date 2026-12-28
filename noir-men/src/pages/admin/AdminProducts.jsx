import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, IMG } from '../../data/catalog';
import { Confirm, Pagination, Button } from '../../components/ui/UI';
import { IconClose, IconEdit, IconSearch } from '../../components/ui/Icons';
import { STATUS_BADGE } from '../../components/admin/AdminBits';
import { money, slugify } from '../../utils/helpers';

export function AdminProducts() {
  const { products, deleteProduct, notify } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const per = 10;

  const filtered = useMemo(() => {
    let out = products;
    if (q) out = out.filter((p) => (p.name + p.sku).toLowerCase().includes(q.toLowerCase()));
    if (cat) out = out.filter((p) => p.category === cat);
    if (status === 'active') out = out.filter((p) => p.stock > 0);
    if (status === 'sale') out = out.filter((p) => p.isSale);
    return out;
  }, [products, q, cat, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / per));
  const slice = filtered.slice((page - 1) * per, page * per);

  const doDelete = () => {
    deleteProduct(toDelete);
    notify('Product deleted', 'muted');
    setToDelete(null);
  };

  return (
    <>
      <div className="toolbar">
        <div className="searchbox grow">
          <span className="searchbox-ico">
            <IconSearch size={15} />
          </span>
          <input
            className="input"
            placeholder="Search products or SKU…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <select
          className="select"
          value={cat}
          onChange={(e) => {
            setCat(e.target.value);
            setPage(1);
          }}
          style={{ width: 'auto' }}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
        <select
          className="select"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          style={{ width: 'auto' }}
        >
          <option value="">All statuses</option>
          <option value="active">In stock</option>
          <option value="sale">On sale</option>
        </select>
        <Link to="/admin/products/new" className="btn btn-primary btn-sm">
          + Add product
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Status</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {slice.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <Link to={`/admin/products/${p.slug}/edit`} className="prod-cell">
                      <img className="img-cell" src={p.img} alt="" />
                      <span>
                        <b>{p.name}</b>
                        <small>{p.sku}</small>
                      </span>
                    </Link>
                  </td>
                  <td className="muted">{p.sku}</td>
                  <td className="muted">{p.category}</td>
                  <td>{STATUS_BADGE(p.stock === 0 ? 'Out of stock' : p.isSale ? 'On sale' : p.stock < 30 ? 'Low' : 'Active')}</td>
                  <td><b>{money(p.price)}</b></td>
                  <td className="muted">{p.stock}</td>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-end' }}>
                      <Link className="btn-icon-sm" to={`/admin/products/${p.slug}/edit`} title="Edit">
                        <IconEdit size={13} />
                      </Link>
                      <button type="button" className="btn-icon-sm danger" onClick={() => setToDelete(p.slug)} title="Delete">
                        <IconClose size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination page={page} pages={pages} setPage={setPage} />
      <Confirm
        open={!!toDelete}
        onCancel={() => setToDelete(null)}
        onConfirm={doDelete}
        title="Delete product?"
        text="This permanently removes the product from your live catalog."
      />
    </>
  );
}

export function AdminProductForm({ product }) {
  const { upsertProduct, notify } = useStore();
  const navigate = useNavigate();
  const isEdit = !!product;
  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || 'T-Shirts',
    price: product?.price || '',
    compareAt: product?.compareAt || '',
    stock: product?.stock ?? 100,
    sku: product?.sku || '',
    blurb: product?.blurb || '',
    fabric: product?.fabric || '100% Organic Combed Cotton',
    weight: product?.weight || '280 GSM',
    colors: product?.colors?.join(', ') || 'Black, White',
    sizes: product?.sizes?.join(', ') || 'XS, S, M, L, XL, XXL',
    img: product?.img || '',
    newFlag: product?.isNew ?? true,
    bestFlag: product?.isBest ?? false,
    saleFlag: product?.isSale ?? false,
  });
  const [err, setErr] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr('Product name is required.');
    if (form.price === '' || Number(form.price) <= 0) return setErr('Price must be greater than 0.');
    if (form.compareAt && Number(form.compareAt) <= Number(form.price))
      return setErr('Compare-at price must be higher than the selling price.');
    if (form.stock === '' || !Number.isFinite(Number(form.stock)) || Number(form.stock) < 0)
      return setErr('Stock must be a non-negative number.');
    if (!form.sku.trim()) return setErr('SKU is required.');
    const colors = form.colors.split(',').map((s) => s.trim()).filter(Boolean);
    const sizes = form.sizes.split(',').map((s) => s.trim()).filter(Boolean);
    if (!colors.length) return setErr('Add at least one color.');
    if (!sizes.length) return setErr('Add at least one size.');

    const slug = isEdit ? product.slug : slugify(form.name);
    const imgUrl = form.img.trim() || IMG('1552374196-1ab2a1c593e8');
    upsertProduct({
      slug,
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      compareAt: form.compareAt ? Number(form.compareAt) : 0,
      stock: Number(form.stock) || 0,
      sku: form.sku.trim(),
      blurb: form.blurb.trim() || 'A signature NOIR MEN garment.',
      fabric: form.fabric.trim() || 'Atelier Natural Fiber',
      weight: form.weight.trim() || 'Midweight',
      fit: product?.fit || 'Tailored Modern Fit',
      care: product?.care || 'Cold wash or dry clean',
      colors,
      sizes,
      img: imgUrl,
      gallery: product?.gallery?.length ? product.gallery : [imgUrl, IMG('1617137968427-85924c800a22')],
      isNew: form.newFlag,
      isBest: form.bestFlag,
      isSale: form.saleFlag,
    });
    notify(isEdit ? 'Product updated in live catalog' : 'Product added to live catalog');
    navigate('/admin/products');
  };

  return (
    <form onSubmit={submit} className="card" style={{ maxWidth: 800 }}>
      <div className="flex-between mb-3">
        <h3>{isEdit ? `Edit — ${product.name}` : 'New product'}</h3>
        {isEdit && <span className="muted small">{product.sku}</span>}
      </div>
      {err && (
        <div className="notice mb-2" style={{ borderLeft: '3px solid var(--nm-red)' }}>
          {err}
        </div>
      )}
      <div className="flex-between" style={{ gap: 16 }}>
        <div className="field" style={{ flex: 2 }}>
          <label className="field-label">Product name *</label>
          <input className="input" value={form.name} onChange={set('name')} placeholder="e.g. Heavyweight Overshirt" />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Category</label>
          <select className="select" value={form.category} onChange={set('category')}>
            {CATEGORIES.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex-between" style={{ gap: 16 }}>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">
            Base Price ({form.price ? money(Number(form.price)) : 'EGP 0'}) *
          </label>
          <input className="input" type="number" min="1" value={form.price} onChange={set('price')} />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Compare-at Base</label>
          <input className="input" type="number" min="0" value={form.compareAt} onChange={set('compareAt')} />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">SKU *</label>
          <input className="input" value={form.sku} onChange={set('sku')} placeholder="NM-XXX-000" />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Stock</label>
          <input className="input" type="number" min="0" value={form.stock} onChange={set('stock')} />
        </div>
      </div>
      <div className="flex-between" style={{ gap: 16 }}>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Colors (comma separated)</label>
          <input className="input" value={form.colors} onChange={set('colors')} />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Sizes (comma separated)</label>
          <input className="input" value={form.sizes} onChange={set('sizes')} />
        </div>
      </div>
      <div className="flex-between" style={{ gap: 16 }}>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Fabric</label>
          <input className="input" value={form.fabric} onChange={set('fabric')} />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Weight / Spec</label>
          <input className="input" value={form.weight} onChange={set('weight')} />
        </div>
      </div>
      <div className="field">
        <label className="field-label">Image URL</label>
        <input className="input" value={form.img} onChange={set('img')} placeholder="https://images.unsplash.com/…" />
      </div>
      <div className="field">
        <label className="field-label">Description</label>
        <textarea className="textarea" value={form.blurb} onChange={set('blurb')} />
      </div>
      <div className="flex-center mb-3" style={{ gap: 28 }}>
        <label className="check">
          <input type="checkbox" checked={form.newFlag} onChange={(e) => setForm({ ...form, newFlag: e.target.checked })} /> New arrival
        </label>
        <label className="check">
          <input type="checkbox" checked={form.bestFlag} onChange={(e) => setForm({ ...form, bestFlag: e.target.checked })} /> Best seller
        </label>
        <label className="check">
          <input type="checkbox" checked={form.saleFlag} onChange={(e) => setForm({ ...form, saleFlag: e.target.checked })} /> On sale
        </label>
      </div>
      <div className="flex-between">
        <Button type="button" variant="ghost" onClick={() => navigate('/admin/products')}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {isEdit ? 'Save changes' : 'Create product'}
        </Button>
      </div>
    </form>
  );
}
