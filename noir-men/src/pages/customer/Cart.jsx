import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button, Qty, EmptyState, Breadcrumb } from '../../components/ui/UI';
import { IconArrowLeft, IconArrowRight, IconBag, IconCheck } from '../../components/ui/Icons';
import { money } from '../../utils/helpers';

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeFromCart,
    subtotal,
    freeShipping,
    freeShippingProgress,
    threshold,
    standardFee,
    appliedCoupon,
    applyCouponToCart,
    removeCoupon,
    computeDiscount,
  } = useStore();

  const [code, setCode] = useState('');
  const [couponErr, setCouponErr] = useState('');

  const sub = subtotal();
  const discount = computeDiscount(sub);
  const shipping = freeShipping ? 0 : standardFee;
  const total = Math.max(sub + shipping - discount, 0);

  const redeem = (e) => {
    e.preventDefault();
    const res = applyCouponToCart(code);
    if (res.ok) {
      setCouponErr('');
      setCode('');
    } else {
      setCouponErr(res.message);
    }
  };

  if (!cart.length) {
    return (
      <EmptyState
        icon={<IconBag size={38} />}
        title="Your bag is empty"
        sub="Browse the collection and add something built to last."
        action={
          <Button to="/shop" variant="primary">
            Shop all
          </Button>
        }
      />
    );
  }

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Bag' }]} />
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1 className="page-title">Your Bag</h1>
      </div>
      <section className="cart-layout section-tight" style={{ paddingTop: 8 }}>
        <div>
          {cart.map((item) => (
            <div className="cart-row" key={item.key}>
              <Link to={`/product/${item.slug}`}>
                <img className="cart-img" src={item.image} alt={item.name} />
              </Link>
              <div>
                <Link to={`/product/${item.slug}`} className="cart-name">
                  {item.name}
                </Link>
                <div className="cart-var">
                  {item.color} / {item.size}
                </div>
                <div className="cart-line">
                  <Qty value={item.qty} onChange={(q) => updateQty(item.key, q)} />
                  <button type="button" className="cart-del" onClick={() => removeFromCart(item.key)}>
                    Remove
                  </button>
                </div>
              </div>
              <div className="cart-price">{money(item.price * item.qty)}</div>
            </div>
          ))}
          <div className="mt-3">
            <Link to="/shop" className="btn btn-ghost">
              <IconArrowLeft size={14} /> Continue shopping
            </Link>
          </div>
        </div>

        <div className="summary-box" style={{ position: 'sticky', top: 92 }}>
          <h3 className="mb-2" style={{ fontFamily: 'var(--nm-serif)', fontSize: 24, fontWeight: 400 }}>
            Order summary
          </h3>
          <div className="fsl-progress">
            <i style={{ width: `${Math.round(freeShippingProgress * 100)}%` }} />
          </div>
          <p className="muted small mb-2" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {freeShipping ? (
              <>
                <IconCheck size={14} /> Complimentary shipping unlocked
              </>
            ) : (
              `${money(threshold - sub)} away from complimentary shipping`
            )}
          </p>

          {appliedCoupon ? (
            <div className="notice mb-2" style={{ justifyContent: 'space-between', background: 'var(--nm-bg)' }}>
              <span className="status status-ok">
                {appliedCoupon.code} applied (−{money(discount)})
              </span>
              <button type="button" className="cart-del" onClick={removeCoupon}>
                Remove
              </button>
            </div>
          ) : (
            <form className="coupon-inner" onSubmit={redeem}>
              <input
                className="input"
                placeholder="Promo code (try NOIR10)"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  setCouponErr('');
                }}
              />
              <Button type="submit" variant="ghost" className="btn-sm">
                Apply
              </Button>
            </form>
          )}
          {couponErr && <p className="err-text mb-2">{couponErr}</p>}

          <div className="summary-row">
            <span>Subtotal</span>
            <b>{money(sub)}</b>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <b>{shipping === 0 ? 'Complimentary' : money(shipping)}</b>
          </div>
          {discount > 0 && (
            <div className="summary-row" style={{ color: 'var(--nm-green)' }}>
              <span>Discount ({appliedCoupon?.code})</span>
              <b>−{money(discount)}</b>
            </div>
          )}
          <div className="summary-total">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          <Button to="/checkout" variant="primary" block size="lg" className="mt-2">
            Proceed to checkout <IconArrowRight size={14} />
          </Button>
        </div>
      </section>
    </div>
  );
}
