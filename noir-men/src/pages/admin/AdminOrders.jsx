import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Confirm, Button, Pagination } from '../../components/ui/UI';
import { IconSearch } from '../../components/ui/Icons';
import { STATUS_BADGE } from '../../components/admin/AdminBits';
import { money, formatDate } from '../../utils/helpers';

const STATUSES = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export function AdminOrders() {
  const { orders, getProductBySlug } = useStore();
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let out = orders;
    if (status !== 'All') out = out.filter((o) => o.status === status);
    if (q) out = out.filter((o) => (o.id + o.customer + o.email).toLowerCase().includes(q.toLowerCase()));
    return out;
  }, [orders, status, q]);

  return (
    <>
      <div className="toolbar">
        <div className="segment">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              className={status === s ? 'on' : ''}
              onClick={() => {
                setStatus(s);
                setPage(1);
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="searchbox grow">
          <span className="searchbox-ico">
            <IconSearch size={15} />
          </span>
          <input
            className="input"
            placeholder="Search order or customer…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Status</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice((page - 1) * 8, page * 8).map((o) => (
                <tr key={o.id}>
                  <td><Link to={`/admin/orders/${o.id}`}><b>{o.id}</b></Link></td>
                  <td>
                    <span className="prod-cell">
                      <img className="thumb-avatar" src={getProductBySlug(o.items[0]?.slug)?.img} alt="" />
                      <span><b>{o.customer}</b></span>
                    </span>
                  </td>
                  <td className="muted">{formatDate(o.date)}</td>
                  <td className="muted">{o.items.length}</td>
                  <td>{STATUS_BADGE(o.status)}</td>
                  <td><b>{money(o.total)}</b></td>
                  <td><Link className="btn btn-text" to={`/admin/orders/${o.id}`}>Manage</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination page={page} pages={Math.ceil(filtered.length / 8)} setPage={setPage} />
    </>
  );
}

export function AdminOrderDetail() {
  const { id } = useParams();
  const { orders, setOrders, hydrateOrderItems, notify } = useStore();
  const order = orders.find((o) => o.id === id);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const setStatus = (s) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status: s,
              shipped: s === 'Shipped' && !o.shipped ? new Date().toISOString().slice(0, 10) : o.shipped,
              tracking: s === 'Shipped' && !o.tracking ? `NM-${String(Date.now()).slice(-6)}` : o.tracking,
            }
          : o
      )
    );
    notify(`Order marked ${s}`);
  };

  if (!order) {
    return (
      <div className="empty">
        <h3 className="empty-title">Order not found</h3>
        <Button to="/admin/orders" variant="ghost">Back to orders</Button>
      </div>
    );
  }

  const items = hydrateOrderItems(order.items);

  return (
    <>
      <div className="flex-between mb-3">
        <div>
          <h3 style={{ fontFamily: 'var(--nm-serif)', fontWeight: 400, fontSize: 28 }}>Order {order.id}</h3>
          <p className="muted small">Placed {formatDate(order.date)} · {order.email}</p>
        </div>
        <div className="flex-center">
          <span>{STATUS_BADGE(order.status)}</span>
          {order.status === 'Processing' && (
            <Button variant="primary" className="btn-sm" onClick={() => setStatus('Shipped')}>
              Mark shipped
            </Button>
          )}
          {order.status === 'Shipped' && (
            <Button variant="primary" className="btn-sm" onClick={() => setStatus('Delivered')}>
              Mark delivered
            </Button>
          )}
          {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
            <Button variant="ghost" className="btn-sm" onClick={() => setConfirmCancel(true)}>
              Cancel order
            </Button>
          )}
        </div>
      </div>

      <div className="admin-cards">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Variant</th>
                  <th>Qty</th>
                  <th>Line total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.key}>
                    <td>
                      <span className="prod-cell">
                        <img className="img-cell" src={item.image} alt={item.name} />
                        <span>
                          <b>{item.name}</b>
                          <small>{item.slug}</small>
                        </span>
                      </span>
                    </td>
                    <td className="muted">{item.color} / {item.size}</td>
                    <td className="muted">{item.qty}</td>
                    <td><b>{money(item.price * item.qty)}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="summary-box" style={{ alignSelf: 'start' }}>
          <h3 className="panel-title2 mb-2">Order summary</h3>
          <div className="summary-row"><span>Subtotal</span><b>{money(order.subtotal)}</b></div>
          <div className="summary-row"><span>Shipping</span><b>{order.shipping === 0 ? 'Complimentary' : money(order.shipping)}</b></div>
          {order.discount > 0 && (
            <div className="summary-row" style={{ color: 'var(--nm-green)' }}>
              <span>Discount</span>
              <b>−{money(order.discount)}</b>
            </div>
          )}
          <div className="summary-total"><span>Total</span><span>{money(order.total)}</span></div>
          <div className="summary-row"><span>Payment</span><b>{order.method}</b></div>
          <div className="divider my-2" />
          <h3 className="panel-title2 mb-2">Client</h3>
          <p className="muted small mb-2">
            {order.customer}<br />{order.address}<br />{order.city || ''} {order.zip || ''}
          </p>
          {order.tracking && <div className="status status-ok">{order.carrier || 'Courier'} · {order.tracking}</div>}
        </div>
      </div>
      <Confirm
        open={confirmCancel}
        onCancel={() => setConfirmCancel(false)}
        onConfirm={() => {
          setStatus('Cancelled');
          setConfirmCancel(false);
        }}
        title="Cancel this order?"
        text="The client will be notified automatically and refunded."
        confirmLabel="Cancel order"
      />
    </>
  );
}
