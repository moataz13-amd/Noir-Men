import { useState } from 'react';
import { Link, Navigate, useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button, Breadcrumb } from '../../components/ui/UI';
import { money, formatDate } from '../../utils/helpers';

const TABS = [
  { k: 'overview', l: 'Overview' },
  { k: 'orders', l: 'Orders' },
  { k: 'profile', l: 'Profile' },
  { k: 'addresses', l: 'Addresses' },
];

export default function AccountPage() {
  const { tab = 'overview' } = useParams();
  const { customer, logout, orders, wishlist } = useStore();
  const navigate = useNavigate();

  if (!customer) return <Navigate to="/login" replace />;

  const tier = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Account' }]} />
      <div className="flex-between page-head" style={{ paddingTop: 8 }}>
        <div>
          <h1 className="page-title">Hi, {customer.name.split(' ')[0]}</h1>
          <p className="page-sub">
            {customer.email} · Atelier Member since {customer.memberSince}
          </p>
        </div>
        <Button
          variant="ghost"
          className="btn-sm"
          onClick={() => {
            logout();
            navigate('/');
          }}
        >
          Sign out
        </Button>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.k} className={`tab ${tab === t.k ? 'on' : ''}`} onClick={() => navigate(`/account/${t.k}`)}>
            {t.l}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="kpis admin-cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 28 }}>
            <div className="kpi">
              <div className="kpi-label">Orders</div>
              <div className="kpi-value">{orders.length}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Total spent</div>
              <div className="kpi-value">{money(tier)}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Saved pieces</div>
              <div className="kpi-value">{wishlist.length}</div>
            </div>
          </div>
          <OrdersSection orders={orders.slice(0, 4)} />
        </>
      )}

      {tab === 'orders' && <OrdersSection orders={orders} />}
      {tab === 'profile' && <ProfileSection />}
      {tab === 'addresses' && <AddressesSection />}
    </div>
  );
}

export function AccountOrderDetail() {
  const { id } = useParams();
  const { orders, hydrateOrderItems } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="container empty">
        <h3 className="empty-title">Order not found</h3>
        <Button to="/account/orders" variant="ghost">
          Back to orders
        </Button>
      </div>
    );
  }

  const items = hydrateOrderItems(order.items);
  const doneIdx = ['Delivered', 'Cancelled'].includes(order.status)
    ? 4
    : order.status === 'Shipped'
    ? 3
    : order.status === 'Processing'
    ? 1
    : 0;
  const DELIVERY = ['Order confirmed', 'Packed & dispatched', 'In transit', 'Delivered'];

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Account', to: '/account/orders' }, { label: order.id }]} />
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1 className="page-title">Order {order.id}</h1>
        <p className="page-sub">
          Placed {formatDate(order.date)} ·{' '}
          <span
            className={`status status-${
              order.status === 'Cancelled' ? 'err' : order.status === 'Delivered' ? 'ok' : 'warn'
            }`}
          >
            {order.status}
          </span>
        </p>
      </div>
      <section className="cart-layout section-tight" style={{ paddingTop: 8 }}>
        <div>
          <div className="panel mb-3">
            <h3 className="panel-title">Shipment status</h3>
            <div className="timeline">
              {DELIVERY.map((label, i) => (
                <div
                  key={i}
                  className={`tl-item ${i < doneIdx ? 'done' : ''} ${
                    i === doneIdx - 1 && order.status !== 'Cancelled' ? 'active' : ''
                  }`}
                >
                  <div className="tl-title">{label}</div>
                  <div className="tl-date">
                    {i === 0 && formatDate(order.date)}
                    {i === 1 && (order.shipped ? formatDate(order.shipped) : 'Preparing in atelier')}
                    {i === 2 &&
                      (order.tracking ? `${order.carrier} · ${order.tracking}` : 'Tracking number assigned upon dispatch')}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="panel">
            <h3 className="panel-title">Items</h3>
            {items.map((item) => (
              <div className="cd-row" key={item.key}>
                <img className="cd-img" src={item.image} alt={item.name} />
                <div>
                  <Link to={`/product/${item.slug}`} className="cd-name">
                    {item.name}
                  </Link>
                  <div className="cd-var">
                    {item.color} / {item.size} · Qty {item.qty}
                  </div>
                </div>
                <div className="cd-price">{money(item.price * item.qty)}</div>
              </div>
            ))}
            <div className="summary-row" style={{ paddingTop: 14 }}>
              <span>Subtotal</span>
              <b>{money(order.subtotal)}</b>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <b>{order.shipping === 0 ? 'Complimentary' : money(order.shipping)}</b>
            </div>
            {order.discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--nm-green)' }}>
                <span>Discount</span>
                <b>−{money(order.discount)}</b>
              </div>
            )}
            <div className="summary-total">
              <span>Total</span>
              <span>{money(order.total)}</span>
            </div>
          </div>
        </div>
        <div>
          <div className="summary-box">
            <h3 className="mb-2" style={{ fontFamily: 'var(--nm-serif)', fontSize: 22, fontWeight: 400 }}>
              Delivery
            </h3>
            <p className="muted small mb-1">
              <b>{order.customer}</b>
            </p>
            <p className="muted small mb-2">
              {order.address}
              {order.city ? `, ${order.city}` : ''} {order.zip || ''}
            </p>
            <p className="status status-ok">Paid via {order.method}</p>
          </div>
          <Button to="/shop" variant="ghost" block className="mt-2">
            Shop again
          </Button>
        </div>
      </section>
    </div>
  );
}

function OrdersSection({ orders }) {
  return (
    <div className="panel" style={{ marginBottom: 48 }}>
      <h3 className="panel-title">Order history</h3>
      <div className="table-wrap" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Status</th>
              <th>Items</th>
              <th className="num">Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <b>{o.id}</b>
                </td>
                <td className="muted">{formatDate(o.date)}</td>
                <td>
                  <span
                    className={`status status-${
                      o.status === 'Delivered' ? 'ok' : o.status === 'Cancelled' ? 'err' : 'warn'
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="muted">{o.items.length}</td>
                <td className="num">
                  <b>{money(o.total)}</b>
                </td>
                <td>
                  <Link className="btn btn-text" to={`/account/orders/${o.id}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProfileSection() {
  const { customer, updateCustomerProfile } = useStore();
  const [name, setName] = useState(customer?.name || '');
  const [newsletter, setNewsletter] = useState(customer?.newsletter ?? true);
  const [err, setErr] = useState('');
  const save = () => {
    if (!name.trim()) return setErr('Enter your full name');
    setErr('');
    updateCustomerProfile({ name: name.trim(), newsletter });
  };
  return (
    <div className="panel" style={{ maxWidth: 560, marginBottom: 48 }}>
      <h3 className="panel-title">Profile details</h3>
      <div className="field">
        <label className="field-label">Full name</label>
        <input
          className="input"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErr('');
          }}
        />
        {err && <span className="err-text">{err}</span>}
      </div>
      <div className="field">
        <label className="field-label">Email</label>
        <input className="input" value={customer?.email || ''} disabled />
      </div>
      <label className="check mb-3">
        <input type="checkbox" checked={newsletter} onChange={() => setNewsletter(!newsletter)} />
        <span>Subscribe to style notes & seasonal drops</span>
      </label>
      <Button onClick={save}>Save changes</Button>
    </div>
  );
}

function AddressesSection() {
  const { savedAddress, setSavedAddress, notify } = useStore();
  const [addr, setAddr] = useState(savedAddress?.address || '');
  const [apt, setApt] = useState(savedAddress?.apartment || '');
  const [city, setCity] = useState(savedAddress?.city || '');
  const [zip, setZip] = useState(savedAddress?.zip || '');
  const [country, setCountry] = useState(savedAddress?.country || 'Egypt');
  const [err, setErr] = useState('');

  const save = () => {
    if (!addr.trim()) return setErr('Address is required');
    if (!city.trim()) return setErr('City is required');
    setErr('');
    setSavedAddress({ address: addr.trim(), apartment: apt.trim(), city: city.trim(), zip: zip.trim(), country });
    notify('Default shipping address updated');
  };

  return (
    <div className="panel" style={{ maxWidth: 560, marginBottom: 48 }}>
      <h3 className="panel-title">Default shipping address</h3>
      <div className="field">
        <label className="field-label">Street Address</label>
        <input
          className="input"
          value={addr}
          onChange={(e) => {
            setAddr(e.target.value);
            setErr('');
          }}
        />
      </div>
      <div className="field">
        <label className="field-label">Apartment / Suite</label>
        <input className="input" value={apt} onChange={(e) => setApt(e.target.value)} />
      </div>
      <div className="flex-between" style={{ gap: 14 }}>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">City</label>
          <input
            className="input"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setErr('');
            }}
          />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label className="field-label">Postal / ZIP</label>
          <input className="input" value={zip} onChange={(e) => setZip(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label className="field-label">Country</label>
        <select className="select" value={country} onChange={(e) => setCountry(e.target.value)}>
          <option>Egypt</option>
          <option>United Arab Emirates</option>
          <option>Saudi Arabia</option>
          <option>United Kingdom</option>
          <option>United States</option>
        </select>
      </div>
      {err && <p className="err-text mb-2">{err}</p>}
      <Button onClick={save}>Save address</Button>
    </div>
  );
}
