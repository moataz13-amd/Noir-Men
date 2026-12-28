import { Link, useParams } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button } from '../../components/ui/UI';
import { IconCheck, IconTruck } from '../../components/ui/Icons';
import { money, formatDate } from '../../utils/helpers';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const { orders, hydrateOrderItems } = useStore();
  const order = orders.find((o) => o.id === id);
  const items = order ? hydrateOrderItems(order.items) : [];

  return (
    <div className="container">
      <div className="success-hero">
        <div className="success-check">
          <IconCheck size={28} />
        </div>
        <h1 className="cta-title" style={{ color: 'var(--nm-ink)' }}>Thank you — order confirmed</h1>
        <p className="page-sub" style={{ margin: '8px auto 0' }}>
          {order ? (
            <>
              Order <b>{order.id}</b> placed on {formatDate(order.date)}. A confirmation was sent to <b>{order.email}</b>.
            </>
          ) : (
            'Your order has been placed successfully. A confirmation email is on its way.'
          )}
        </p>
      </div>

      <section className="cart-layout section-tight" style={{ paddingTop: 10 }}>
        <div>
          <div className="panel mb-3">
            <h3 className="panel-title">What happens next</h3>
            <div className="timeline">
              {[
                { t: 'Order confirmed', d: 'We received your order and assigned it to the atelier.', done: true },
                { t: 'Quality inspection & packing', d: 'Each garment is steamed and packed within 24 hours.', done: order?.status !== 'Processing' },
                { t: 'In transit', d: 'You will receive live courier tracking updates by email.', done: order?.status === 'Delivered' },
                { t: 'Delivered', d: 'Signature required on arrival.', done: order?.status === 'Delivered' },
              ].map((s, i) => (
                <div key={i} className={`tl-item ${s.done ? 'done' : ''}`}>
                  <div className="tl-title">{s.t}</div>
                  <div className="tl-date">{s.d}</div>
                </div>
              ))}
            </div>
          </div>
          {order && (
            <div className="panel">
              <h3 className="panel-title">Order details</h3>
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
                <span>Total paid</span>
                <span>{money(order.total)}</span>
              </div>
              <div className="summary-row">
                <span>Payment method</span>
                <b>{order.method}</b>
              </div>
              <div className="summary-row">
                <span>Deliver to</span>
                <b>
                  {order.address}, {order.city} {order.zip}, {order.country}
                </b>
              </div>
            </div>
          )}
        </div>

        <div className="summary-box">
          <h3 className="mb-2" style={{ fontFamily: 'var(--nm-serif)', fontSize: 22, fontWeight: 400 }}>
            Concierge support
          </h3>
          <p className="muted small mb-3">
            Track your order anytime from your account, or contact our client concierge — replies within 2 hours.
          </p>
          <Button to={order ? `/account/orders/${order.id}` : '/account/orders'} variant="primary" block>
            Track my order
          </Button>
          <Button to="/shop" variant="ghost" block className="mt-1">
            Continue shopping
          </Button>
          <div className="notice notice-info mt-2">
            <IconTruck size={16} />
            <span>Courier: {order?.carrier || 'Aramex Priority'}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
