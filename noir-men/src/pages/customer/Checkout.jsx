import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button, Breadcrumb } from '../../components/ui/UI';
import { IconArrowLeft, IconArrowRight, IconBag, IconLock } from '../../components/ui/Icons';
import { money, isEmail } from '../../utils/helpers';

const STEPS = ['Contact', 'Delivery', 'Payment'];

const PayVisa = () => (
  <svg viewBox="0 0 56 18" width="56" height="18" aria-hidden>
    <rect width="56" height="18" rx="3" fill="#1A1F71" />
    <rect y="13.5" width="56" height="4.5" fill="#F7B600" />
    <text x="28" y="12.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontStyle="italic" fontWeight="bold" fontSize="11" letterSpacing="0.5" fill="#fff">VISA</text>
  </svg>
);

const PayMastercard = () => (
  <svg viewBox="0 0 44 26" width="44" height="26" aria-hidden>
    <rect width="44" height="26" rx="4" fill="#fff" stroke="#E3E3DF" strokeWidth="1" />
    <circle cx="17" cy="13" r="9" fill="#EB001B" />
    <circle cx="27" cy="13" r="9" fill="#F79E1B" />
    <path fill="#FF5F00" d="M22 5.8a9 9 0 0 1 0 14.4 9 9 0 0 1 0-14.4z" />
  </svg>
);

const PayAmex = () => (
  <svg viewBox="0 0 56 18" width="56" height="18" aria-hidden>
    <rect width="56" height="18" rx="3" fill="#2E77BC" />
    <text x="28" y="12.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="9.5" letterSpacing="0.3" fill="#fff">AMEX</text>
  </svg>
);

const PayPaypal = () => (
  <svg viewBox="0 0 78 20" width="78" height="20" aria-hidden>
    <text x="26" y="14.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontStyle="italic" fontWeight="bold" fontSize="15" fill="#003087">Pay</text>
    <text x="54" y="14.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontStyle="italic" fontWeight="bold" fontSize="15" fill="#009CDE">Pal</text>
  </svg>
);

const PayApple = () => (
  <svg viewBox="0 0 72 18" width="72" height="18" aria-hidden>
    <rect width="72" height="18" rx="3" fill="#000" />
    <text x="37" y="13" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="11.5" fontWeight="bold" fill="#fff" letterSpacing="0.3"> Pay</text>
  </svg>
);

const formatCardNum = (v) =>
  v
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();

const formatExpiry = (v) => {
  const digits = v.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
  return digits;
};

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    freeShipping,
    standardFee,
    expressFee,
    appliedCoupon,
    applyCouponToCart,
    removeCoupon,
    computeDiscount,
    placeOrder,
    customer,
    savedAddress,
  } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoErr, setPromoErr] = useState('');

  const nameParts = (customer?.name || '').trim().split(' ');
  const [form, setForm] = useState({
    email: customer?.email || '',
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    address: savedAddress?.address || '',
    apartment: savedAddress?.apartment || '',
    city: savedAddress?.city || '',
    zip: savedAddress?.zip || '',
    country: savedAddress?.country || 'Egypt',
    shippingMethod: 'standard',
    payment: 'card',
    cardNum: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [terms, setTerms] = useState(true);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors((prev) => ({ ...prev, [k]: '' }));
  };

  const validateStep = (targetStep) => {
    const err = {};
    if (targetStep === 0) {
      if (!form.email.trim()) err.email = 'Enter your email';
      else if (!isEmail(form.email)) err.email = 'Enter a valid email';
    }
    if (targetStep === 1) {
      if (!form.firstName.trim()) err.firstName = 'Enter your first name';
      if (!form.lastName.trim()) err.lastName = 'Enter your last name';
      if (!form.address.trim()) err.address = 'Street and number is required';
      if (!form.city.trim()) err.city = 'Enter your city';
      if (!form.zip.trim()) err.zip = 'Enter your ZIP / postal code';
      if (!form.country.trim()) err.country = 'Select your country';
      if (!terms) err.terms = 'Please accept the Terms of Service';
    }
    if (targetStep === 2 && form.payment === 'card') {
      const digits = form.cardNum.replace(/\s+/g, '');
      if (!/^\d{13,19}$/.test(digits)) err.cardNum = 'Enter a valid 13–19 digit card number';
      if (!/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/.test(form.cardExpiry.trim())) err.cardExpiry = 'Use MM / YY format';
      if (!/^\d{3,4}$/.test(form.cardCvc.trim())) err.cardCvc = '3–4 digits';
    }
    setErrors(err);
    return !Object.keys(err).length;
  };

  const next = () => {
    if (validateStep(step)) setStep(step + 1);
  };

  const sub = subtotal();
  const discount = computeDiscount(sub);
  const shippingCost = form.shippingMethod === 'express' ? expressFee : freeShipping ? 0 : standardFee;
  const total = Math.max(sub + shippingCost - discount, 0);

  const submit = () => {
    if (!validateStep(2)) return;
    setPlacing(true);
    window.setTimeout(() => {
      const last4 = (form.cardNum.replace(/\D/g, '') || '4242').slice(-4);
      const order = placeOrder({
        customerName: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        address: `${form.address}${form.apartment ? ', ' + form.apartment : ''}`,
        city: form.city,
        zip: form.zip,
        country: form.country,
        shippingMethod: form.shippingMethod,
        payment:
          form.payment === 'card'
            ? `Card •••• ${last4}`
            : form.payment === 'paypal'
            ? 'PayPal'
            : 'Apple Pay',
      });
      navigate(`/order-success/${order.id}`);
    }, 750);
  };

  const applyPromo = (e) => {
    e.preventDefault();
    const res = applyCouponToCart(promoInput);
    if (res.ok) {
      setPromoErr('');
      setPromoInput('');
    } else {
      setPromoErr(res.message);
    }
  };

  if (!cart.length) {
    return (
      <div className="container empty">
        <div className="empty-ico">
          <IconBag size={36} />
        </div>
        <h3 className="empty-title">Nothing to check out</h3>
        <p className="empty-sub">Your bag is empty — add a few pieces first.</p>
        <Button to="/shop" variant="primary">
          Shop now
        </Button>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1 className="page-title">Checkout</h1>
      </div>

      <div className="steps" style={{ marginTop: 20 }}>
        {STEPS.map((s, i) => (
          <div key={s} className={`step ${i < step ? 'done' : ''} ${i === step ? 'active' : ''}`}>
            <button
              type="button"
              className="dot"
              disabled={i >= step}
              onClick={() => i < step && setStep(i)}
              aria-label={`Step ${i + 1}: ${s}`}
            >
              {i < step ? '✓' : i + 1}
            </button>
            <span className="lbl">{s}</span>
          </div>
        ))}
      </div>

      <section className="co-grid" style={{ paddingBottom: 72 }}>
        <div>
          {step === 0 && (
            <div className="panel">
              <h3 className="panel-title">Contact information</h3>
              <div className="field">
                <label className="field-label">Email</label>
                <input
                  className="input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                />
                {errors.email && <span className="err-text">{errors.email}</span>}
              </div>
              <label className="check">
                <input type="checkbox" defaultChecked />
                <span>Send me private dispatch & tracking updates</span>
              </label>
              <div className="flex-between mt-3">
                <Button to="/cart" variant="ghost">
                  <IconArrowLeft size={14} /> Back to bag
                </Button>
                <Button onClick={next}>
                  Continue <IconArrowRight size={14} />
                </Button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="panel">
              <h3 className="panel-title">Delivery & Courier</h3>
              <div className="flex-between" style={{ gap: 14 }}>
                <div className="field" style={{ flex: 1 }}>
                  <label className="field-label">First name</label>
                  <input className="input" value={form.firstName} onChange={set('firstName')} />
                  {errors.firstName && <span className="err-text">{errors.firstName}</span>}
                </div>
                <div className="field" style={{ flex: 1 }}>
                  <label className="field-label">Last name</label>
                  <input className="input" value={form.lastName} onChange={set('lastName')} />
                  {errors.lastName && <span className="err-text">{errors.lastName}</span>}
                </div>
              </div>
              <div className="field">
                <label className="field-label">Address</label>
                <input className="input" placeholder="Street and number" value={form.address} onChange={set('address')} />
                {errors.address && <span className="err-text">{errors.address}</span>}
              </div>
              <div className="field">
                <label className="field-label">Apartment, suite (optional)</label>
                <input className="input" value={form.apartment} onChange={set('apartment')} />
              </div>
              <div className="flex-between" style={{ gap: 14 }}>
                <div className="field" style={{ flex: 1 }}>
                  <label className="field-label">City</label>
                  <input className="input" value={form.city} onChange={set('city')} />
                  {errors.city && <span className="err-text">{errors.city}</span>}
                </div>
                <div className="field" style={{ flex: 1 }}>
                  <label className="field-label">ZIP / Postal</label>
                  <input className="input" value={form.zip} onChange={set('zip')} />
                  {errors.zip && <span className="err-text">{errors.zip}</span>}
                </div>
              </div>
              <div className="field">
                <label className="field-label">Country</label>
                <select className="select" value={form.country} onChange={set('country')}>
                  <option>Egypt</option>
                  <option>United Arab Emirates</option>
                  <option>Saudi Arabia</option>
                  <option>Kuwait</option>
                  <option>Qatar</option>
                  <option>Bahrain</option>
                  <option>Jordan</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                </select>
                {errors.country && <span className="err-text">{errors.country}</span>}
              </div>

              <div className="field mt-2">
                <label className="field-label">Courier speed</label>
                <div className="payment-opts">
                  <button
                    type="button"
                    className={`pt-opt ${form.shippingMethod === 'standard' ? 'on' : ''}`}
                    onClick={() => setForm({ ...form, shippingMethod: 'standard' })}
                  >
                    <div>
                      <div className="pt-name">Standard Courier</div>
                      <div className="pt-sub">3–5 business days</div>
                    </div>
                    <b>{freeShipping ? 'Complimentary' : money(standardFee)}</b>
                  </button>
                  <button
                    type="button"
                    className={`pt-opt ${form.shippingMethod === 'express' ? 'on' : ''}`}
                    onClick={() => setForm({ ...form, shippingMethod: 'express' })}
                  >
                    <div>
                      <div className="pt-name">DHL Express Priority</div>
                      <div className="pt-sub">1–2 business days · Insured</div>
                    </div>
                    <b>{money(expressFee)}</b>
                  </button>
                </div>
              </div>

              <div className="field mt-2">
                <label className="check">
                  <input
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => {
                      setTerms(e.target.checked);
                      setErrors((prev) => ({ ...prev, terms: '' }));
                    }}
                  />
                  <span>I agree to the Terms of Service</span>
                </label>
                {errors.terms && <span className="err-text">{errors.terms}</span>}
              </div>
              <div className="flex-between mt-3">
                <Button variant="ghost" onClick={() => setStep(0)}>
                  <IconArrowLeft size={14} /> Back
                </Button>
                <Button onClick={next}>
                  Continue <IconArrowRight size={14} />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="panel">
              <div className="flex-between mb-2">
                <h3 className="panel-title" style={{ marginBottom: 0 }}>Payment</h3>
                <span className="faint small flex-center" style={{ gap: 5 }}>
                  <IconLock size={13} /> Encrypted checkout
                </span>
              </div>
              <div className="payment-opts">
                {[
                  {
                    v: 'card',
                    n: 'Credit / Debit card',
                    s: 'Visa · Mastercard · Amex',
                    logos: [<PayVisa key="v" />, <PayMastercard key="m" />, <PayAmex key="a" />],
                  },
                  { v: 'paypal', n: '', s: 'Pay with your PayPal account', logos: [<PayPaypal key="p" />] },
                  { v: 'applepay', n: '', s: 'Fastest. One touch.', logos: [<PayApple key="ap" />] },
                ].map((p) => (
                  <button
                    type="button"
                    key={p.v}
                    className={`pt-opt ${form.payment === p.v ? 'on' : ''}`}
                    onClick={() => {
                      setForm({ ...form, payment: p.v });
                      setErrors({});
                    }}
                  >
                    <div className="pt-name">
                      {p.logos}
                      {p.n && <b>{p.n}</b>}
                    </div>
                    <span className="pt-sub">{p.s}</span>
                  </button>
                ))}
              </div>
              {form.payment === 'card' && (
                <div className="mt-3">
                  <div className="field">
                    <label className="field-label">Card number</label>
                    <input
                      className="input"
                      placeholder="1234 5678 9012 3456"
                      inputMode="numeric"
                      value={form.cardNum}
                      onChange={(e) => {
                        setForm({ ...form, cardNum: formatCardNum(e.target.value) });
                        setErrors((prev) => ({ ...prev, cardNum: '' }));
                      }}
                    />
                    {errors.cardNum && <span className="err-text">{errors.cardNum}</span>}
                  </div>
                  <div className="flex-between" style={{ gap: 14 }}>
                    <div className="field" style={{ flex: 1 }}>
                      <label className="field-label">Expiry</label>
                      <input
                        className="input"
                        placeholder="09 / 28"
                        inputMode="numeric"
                        value={form.cardExpiry}
                        onChange={(e) => {
                          setForm({ ...form, cardExpiry: formatExpiry(e.target.value) });
                          setErrors((prev) => ({ ...prev, cardExpiry: '' }));
                        }}
                      />
                      {errors.cardExpiry && <span className="err-text">{errors.cardExpiry}</span>}
                    </div>
                    <div className="field" style={{ flex: 1 }}>
                      <label className="field-label">CVC</label>
                      <input
                        className="input"
                        placeholder="•••"
                        inputMode="numeric"
                        maxLength={4}
                        value={form.cardCvc}
                        onChange={(e) => {
                          setForm({ ...form, cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) });
                          setErrors((prev) => ({ ...prev, cardCvc: '' }));
                        }}
                      />
                      {errors.cardCvc && <span className="err-text">{errors.cardCvc}</span>}
                    </div>
                  </div>
                </div>
              )}
              <div className="flex-between mt-3">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <IconArrowLeft size={14} /> Back
                </Button>
                <Button variant="primary" onClick={submit} disabled={placing}>
                  {placing ? 'Placing order…' : `Pay ${money(total)}`}
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="summary-box" style={{ position: 'sticky', top: 92 }}>
          <h3 className="mb-2" style={{ fontFamily: 'var(--nm-serif)', fontSize: 24, fontWeight: 400 }}>
            Order summary
          </h3>
          {cart.map((item) => (
            <div className="cd-row" key={item.key}>
              <img className="cd-img" src={item.image} alt={item.name} />
              <div>
                <div className="cd-name">{item.name}</div>
                <div className="cd-var">
                  {item.color} / {item.size} · Qty {item.qty}
                </div>
              </div>
              <div className="cd-price">{money(item.price * item.qty)}</div>
            </div>
          ))}

          <div className="mt-2">
            {appliedCoupon ? (
              <div className="notice mb-2" style={{ justifyContent: 'space-between', background: 'var(--nm-bg)' }}>
                <span className="status status-ok">
                  {appliedCoupon.code} (−{money(discount)})
                </span>
                <button type="button" className="cart-del" onClick={removeCoupon}>
                  Remove
                </button>
              </div>
            ) : (
              <form className="coupon-inner" onSubmit={applyPromo}>
                <input
                  className="input"
                  placeholder="Promo code"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value.toUpperCase());
                    setPromoErr('');
                  }}
                />
                <Button type="submit" variant="ghost" className="btn-sm">
                  Apply
                </Button>
              </form>
            )}
            {promoErr && <p className="err-text mb-2">{promoErr}</p>}
          </div>

          <div className="summary-row" style={{ paddingTop: 10 }}>
            <span>Subtotal</span>
            <b>{money(sub)}</b>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <b>{shippingCost === 0 ? 'Complimentary' : money(shippingCost)}</b>
          </div>
          {discount > 0 && (
            <div className="summary-row" style={{ color: 'var(--nm-green)' }}>
              <span>Discount</span>
              <b>−{money(discount)}</b>
            </div>
          )}
          <div className="summary-row">
            <span>Taxes</span>
            <b>Included</b>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
