import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Confirm, Modal, Button } from '../../components/ui/UI';
import { IconClose, IconEdit } from '../../components/ui/Icons';
import { STATUS_BADGE } from '../../components/admin/AdminBits';
import { money, slugify } from '../../utils/helpers';

/* ---------------- Categories ---------------- */
export function AdminCategories() {
  const { categories, setCategories, products, notify } = useStore();
  const [editing, setEditing] = useState(null);
  const [cErr, setCErr] = useState('');
  const count = (n) => products.filter((p) => p.category === n).length;

  const save = () => {
    if (!editing?.name.trim()) return setCErr('Category name is required.');
    const nextPath = editing.isNew ? slugify(editing.name) : editing.path;
    if (categories.some((c) => c.path === nextPath && (editing.isNew || c.path !== editing.path))) {
      return setCErr('A category with this name already exists.');
    }
    if (editing.isNew) {
      setCategories([...categories, { name: editing.name.trim(), path: nextPath, blurb: editing.blurb.trim(), active: true }]);
      notify('Category created');
    } else {
      setCategories(categories.map((c) => (c.path === editing.path ? { ...c, name: editing.name.trim(), blurb: editing.blurb } : c)));
      notify('Category updated');
    }
    setEditing(null);
    setCErr('');
  };

  return (
    <>
      <div className="toolbar">
        <p className="muted small">{categories.length} categories in catalog</p>
        <Button
          variant="primary"
          className="btn-sm"
          onClick={() => setEditing({ name: '', path: '', blurb: '', active: true, isNew: true })}
        >
          + New category
        </Button>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th>Products</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.path}>
                  <td>
                    <b>{c.name}</b>
                    {c.blurb && <small className="muted"> — {c.blurb}</small>}
                  </td>
                  <td className="muted">/category/{c.path}</td>
                  <td className="muted">{count(c.name)}</td>
                  <td>{STATUS_BADGE(c.active ? 'Active' : 'Hidden')}</td>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-end' }}>
                      <button type="button" className="btn-icon-sm" onClick={() => setEditing(c)} title="Edit">
                        <IconEdit size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn-icon-sm"
                        title={c.active ? 'Hide' : 'Publish'}
                        onClick={() => {
                          setCategories(categories.map((x) => (x.path === c.path ? { ...x, active: !x.active } : x)));
                          notify(c.active ? 'Category hidden' : 'Category published');
                        }}
                      >
                        {c.active ? '●' : '○'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.isNew ? 'New category' : 'Edit category'}>
        <div className="field">
          <label className="field-label">Name</label>
          <input
            className="input"
            value={editing?.name || ''}
            onChange={(e) => {
              setEditing({ ...editing, name: e.target.value });
              setCErr('');
            }}
          />
        </div>
        <div className="field">
          <label className="field-label">Blurb</label>
          <input
            className="input"
            value={editing?.blurb || ''}
            onChange={(e) => setEditing({ ...editing, blurb: e.target.value })}
          />
        </div>
        {cErr && <p className="err-text mb-2">{cErr}</p>}
        <div className="modal-actions">
          <Button variant="ghost" onClick={() => { setEditing(null); setCErr(''); }}>Cancel</Button>
          <Button onClick={save}>Save</Button>
        </div>
      </Modal>
    </>
  );
}

/* ---------------- Inventory ---------------- */
export function AdminInventory() {
  const { products, updateProductStock, notify } = useStore();
  const [filter, setFilter] = useState('all');

  const list = filter === 'low' ? products.filter((p) => p.stock < 30) : products;

  const restock = (slug) => {
    updateProductStock(slug, 50);
    notify('Restocked to 50 units');
  };

  return (
    <>
      <div className="toolbar">
        <p className="muted small">Live stock levels — {products.length} tracked SKUs</p>
        <div className="segment">
          <button type="button" className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>
            All ({products.length})
          </button>
          <button type="button" className={filter === 'low' ? 'on' : ''} onClick={() => setFilter('low')}>
            Low stock ({products.filter((p) => p.stock < 30).length})
          </button>
        </div>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Status</th>
                <th>Stock on hand</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.map((i) => (
                <tr key={i.slug}>
                  <td>
                    <span className="prod-cell">
                      <img className="img-cell" src={i.img} alt="" />
                      <span>
                        <b>{i.name}</b>
                        <small>{i.sku}</small>
                      </span>
                    </span>
                  </td>
                  <td className="muted">{i.category}</td>
                  <td>{STATUS_BADGE(i.stock === 0 ? 'Out of stock' : i.stock < 30 ? 'Low' : 'Active')}</td>
                  <td>
                    <input
                      className="input"
                      type="number"
                      min="0"
                      value={i.stock}
                      onChange={(e) => updateProductStock(i.slug, e.target.value)}
                      style={{ width: 92 }}
                    />
                  </td>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-end' }}>
                      <button type="button" className="btn btn-text" onClick={() => restock(i.slug)}>
                        Restock 50
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

/* ---------------- Coupons ---------------- */
export function AdminCoupons() {
  const { coupons, setCoupons, notify } = useStore();
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [cpErr, setCpErr] = useState('');

  const save = () => {
    if (!editing?.code.trim()) return setCpErr('Coupon code is required.');
    if (editing.code.length < 3) return setCpErr('Coupon code must be at least 3 characters.');
    if (!/^[A-Z0-9_-]+$/.test(editing.code.trim())) return setCpErr('Use only letters, numbers, hyphen or underscore.');
    const val = Number(editing.value);
    if (!Number.isFinite(val) || val <= 0) return setCpErr('Value must be greater than 0.');
    if (editing.type === 'Percent' && val > 100) return setCpErr('Percent coupons cannot exceed 100%.');
    const max = Number(editing.max);
    if (!Number.isFinite(max) || max < 1) return setCpErr('Max uses must be at least 1.');
    if (!editing.expires) return setCpErr('Expiry date is required.');
    setCpErr('');
    const exists = coupons.some((c) => c.code === editing.originalCode);
    setCoupons(
      exists
        ? coupons.map((c) => (c.code === editing.originalCode ? { ...editing, originalCode: undefined } : c))
        : [...coupons, { ...editing, originalCode: undefined, uses: 0 }]
    );
    notify(exists ? 'Coupon updated' : 'Coupon created');
    setEditing(null);
  };

  const blank = { code: '', type: 'Percent', value: 10, uses: 0, max: 200, expires: '2027-06-30', active: true };

  return (
    <>
      <div className="toolbar">
        <p className="muted small">{coupons.length} active & archived promo codes</p>
        <Button variant="primary" onClick={() => setEditing(blank)}>
          + Create coupon
        </Button>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Type</th>
                <th>Value</th>
                <th>Usage</th>
                <th>Expires</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.code}>
                  <td><b>{c.code}</b></td>
                  <td className="muted">{c.type}</td>
                  <td>{c.type === 'Percent' ? `${c.value}%` : money(c.value)}</td>
                  <td className="muted">{c.uses} / {c.max}</td>
                  <td className="muted">{c.expires}</td>
                  <td>{STATUS_BADGE(c.active ? 'Active' : 'Paused')}</td>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-end' }}>
                      <button type="button" className="btn-icon-sm" onClick={() => setEditing({ ...c, originalCode: c.code })} title="Edit">
                        <IconEdit size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn-icon-sm"
                        title={c.active ? 'Pause' : 'Activate'}
                        onClick={() => setCoupons(coupons.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))}
                      >
                        {c.active ? '●' : '○'}
                      </button>
                      <button type="button" className="btn-icon-sm danger" onClick={() => setToDelete(c.code)} title="Delete">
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
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.originalCode ? `Edit ${editing.originalCode}` : 'New coupon'}>
        <div className="column" style={{ display: 'grid', gap: 0 }}>
          <div className="field">
            <label className="field-label">Code</label>
            <input
              className="input"
              value={editing?.code || ''}
              onChange={(e) => setEditing({ ...editing, code: e.target.value.toUpperCase() })}
            />
          </div>
          <div className="flex-between" style={{ gap: 14 }}>
            <div className="field" style={{ flex: 1 }}>
              <label className="field-label">Type</label>
              <select
                className="select"
                value={editing?.type || 'Percent'}
                onChange={(e) => setEditing({ ...editing, type: e.target.value })}
              >
                <option>Percent</option>
                <option>Fixed</option>
              </select>
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="field-label">Value</label>
              <input
                className="input"
                type="number"
                value={editing?.value || ''}
                onChange={(e) => setEditing({ ...editing, value: Number(e.target.value) })}
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="field-label">Max uses</label>
              <input
                className="input"
                type="number"
                value={editing?.max || ''}
                onChange={(e) => setEditing({ ...editing, max: Number(e.target.value) })}
              />
            </div>
          </div>
          <div className="field">
            <label className="field-label">Expires</label>
            <input
              className="input"
              type="date"
              value={editing?.expires || ''}
              onChange={(e) => setEditing({ ...editing, expires: e.target.value })}
            />
          </div>
          <label className="check mb-2">
            <input
              type="checkbox"
              checked={editing?.active}
              onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
            />
            <span>Active</span>
          </label>
          {cpErr && <p className="err-text mb-2">{cpErr}</p>}
          <div className="modal-actions">
            <Button variant="ghost" onClick={() => { setEditing(null); setCpErr(''); }}>Cancel</Button>
            <Button onClick={save}>Save coupon</Button>
          </div>
        </div>
      </Modal>
      <Confirm
        open={!!toDelete}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          setCoupons(coupons.filter((c) => c.code !== toDelete));
          notify('Coupon deleted', 'muted');
          setToDelete(null);
        }}
        title="Delete coupon?"
      />
    </>
  );
}

/* ---------------- Reviews ---------------- */
export function AdminReviews() {
  const { reviews, updateReviewStatus, getProductBySlug } = useStore();
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Customer</th>
              <th>Rating</th>
              <th>Review</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td><b>{getProductBySlug(r.product)?.name || r.product}</b></td>
                <td className="muted">{r.author}</td>
                <td>
                  <span className="stars">
                    {'★'.repeat(r.rating)}
                    <span className="off">{'★'.repeat(5 - r.rating)}</span>
                  </span>
                </td>
                <td style={{ maxWidth: 320 }}>
                  <b className="small">{r.title}</b>
                  <div className="muted small">{r.body}</div>
                </td>
                <td>{STATUS_BADGE(r.status)}</td>
                <td>
                  {r.status !== 'Approved' ? (
                    <button type="button" className="btn btn-text" onClick={() => updateReviewStatus(r.id, 'Approved')}>
                      Approve
                    </button>
                  ) : (
                    <button type="button" className="btn btn-text err-text" onClick={() => updateReviewStatus(r.id, 'Rejected')}>
                      Reject
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Content ---------------- */
export function AdminContent() {
  const { notify } = useStore();
  const [sections, setSections] = useState([
    { key: 'hero', title: 'Homepage hero', type: 'Image + editorial copy', status: 'Published' },
    { key: 'marquee', title: 'Announcement marquee', type: 'Ticker strip', status: 'Published' },
    { key: 'lookbook', title: 'Lookbook 01 · City Tailoring', type: 'Shop the uniform', status: 'Published' },
    { key: 'editorial', title: 'Editorial — The Daily Layer', type: 'Split media', status: 'Published' },
    { key: 'atelier', title: 'Atelier Craftsmanship Pillars', type: '4-column provenance', status: 'Published' },
  ]);
  const toggle = (key) => {
    setSections(sections.map((s) => (s.key === key ? { ...s, status: s.status === 'Published' ? 'Draft' : 'Published' } : s)));
    notify('Section updated');
  };
  return (
    <div className="admin-cards">
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Type</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sections.map((s) => (
                <tr key={s.key}>
                  <td><b>{s.title}</b></td>
                  <td className="muted">{s.type}</td>
                  <td>{STATUS_BADGE(s.status)}</td>
                  <td>
                    <button type="button" className="btn btn-text" onClick={() => toggle(s.key)}>
                      {s.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h3 className="panel-title2 mb-2">Homepage hero</h3>
        <div className="field">
          <label className="field-label">Headline</label>
          <input className="input" defaultValue="Quiet tailoring, built for permanence." />
        </div>
        <div className="field">
          <label className="field-label">CTA label</label>
          <input className="input" defaultValue="Shop New In" />
        </div>
        <div className="field">
          <label className="field-label">CTA link</label>
          <input className="input" defaultValue="/shop?flag=new" />
        </div>
        <Button onClick={() => notify('Homepage content saved')}>Save homepage</Button>
      </div>
    </div>
  );
}
