import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button, FaqList, Breadcrumb } from '../../components/ui/UI';
import {
  IconCheck,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconRefresh,
  IconShield,
  IconSpark,
} from '../../components/ui/Icons';
import { FAQ_DATA } from '../../data/mock';
import { isEmail, money } from '../../utils/helpers';

export function PageShell({ title, sub, children, crumb }) {
  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: crumb || title }]} />
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1 className="page-title">{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export function AboutPage() {
  return (
    <PageShell title="The BASE Atelier" sub="Architectural menswear, quietly obsessed with textile weight and permanence.">
      <section className="ed-grid section-tight">
        <div className="ed-media">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80"
            alt="BASE - بيز editorial"
          />
        </div>
        <div className="ed-info">
          <div className="kicker">Our Philosophy</div>
          <h2 className="ed-title">We build uniforms, not seasonal noise.</h2>
          <p className="ed-body">
            BASE (بيز) began with a single discipline: remove the unnecessary logos, inflate the fabric weight,
            and tailor every seam for a man who dresses intentionally every morning.
          </p>
          <p className="ed-body">
            Every garment is sampled three times across real proportions, enzyme-washed for longevity, and backed
            by our lifetime hardware & seam repair commitment.
          </p>
          <Button to="/shop" variant="primary">
            Explore the archive
          </Button>
        </div>
      </section>
      <section className="section-tight">
        <div className="sec-kicker">By the numbers</div>
        <div className="feats">
          {[
            { i: <IconSpark />, t: '68k+ Clients', s: 'Across 40 countries worldwide' },
            { i: <IconShield />, t: '4.9 / 5 Rating', s: 'Verified client reviews' },
            { i: <IconCheck />, t: '12 Partner Mills', s: 'Audited & OEKO-TEX certified' },
            { i: <IconRefresh />, t: '30-Day Returns', s: 'Complimentary size exchanges' },
          ].map((f) => (
            <div className="feat" key={f.t}>
              <span className="feat-icon">{f.i}</span>
              <span className="feat-title">{f.t}</span>
              <span className="feat-sub">{f.s}</span>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function ContactPage() {
  const { notify, storeSettings } = useStore();
  const [sent, setSent] = useState(false);
  const [c, setC] = useState({ email: '', subject: 'Order question', message: '' });
  const [cErr, setCErr] = useState({});
  const send = (e) => {
    e.preventDefault();
    const err = {};
    if (!c.email.trim()) err.email = 'Enter your email';
    else if (!isEmail(c.email)) err.email = 'Enter a valid email';
    if (!c.subject.trim()) err.subject = 'Choose a subject';
    if (!c.message.trim()) err.message = 'Enter a message';
    else if (c.message.trim().length < 3) err.message = 'Message is too short';
    setCErr(err);
    if (Object.keys(err).length) return;
    setSent(true);
    notify('Message sent to client concierge');
  };
  const up = (k) => (e) => {
    setC({ ...c, [k]: e.target.value });
    setCErr((prev) => ({ ...prev, [k]: '' }));
  };
  return (
    <PageShell title="Client Concierge" sub="Personal styling, sizing advice, or order assistance — answered within hours.">
      <section className="contact-grid section-tight">
        <div>
          <div className="contact-item">
            <span className="ci-ico"><IconMail /></span>
            <div>
              <div className="ci-title">Concierge Email</div>
              <div className="ci-sub">{storeSettings.email || 'support@basemen.com'}</div>
            </div>
          </div>
          <div className="contact-item">
            <span className="ci-ico"><IconPhone /></span>
            <div>
              <div className="ci-title">Direct Line</div>
              <div className="ci-sub">{storeSettings.phone || '+1 (212) 555-0198'} · Sun–Thu, 9am–8pm</div>
            </div>
          </div>
          <div className="contact-item">
            <span className="ci-ico"><IconPin /></span>
            <div>
              <div className="ci-title">Flagship Studio</div>
              <div className="ci-sub">{storeSettings.address || '245 Greene Street, New York, NY 10003'}</div>
            </div>
          </div>
          <div className="contact-item">
            <span className="ci-ico"><IconClock /></span>
            <div>
              <div className="ci-title">Response SLA</div>
              <div className="ci-sub">Average concierge reply time under 2 business hours.</div>
            </div>
          </div>
        </div>
        {sent ? (
          <div
            className="card text-center"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            <div className="success-check">
              <IconCheck size={26} />
            </div>
            <h3 className="mb-1" style={{ fontFamily: 'var(--nm-serif)', fontWeight: 400, fontSize: 28 }}>
              Message received
            </h3>
            <p className="muted small mb-2">Thank you for reaching out — a concierge advisor will reply shortly.</p>
            <Button variant="ghost" onClick={() => setSent(false)}>
              Send another
            </Button>
          </div>
        ) : (
          <form className="card" onSubmit={send} noValidate>
            <div className="field">
              <label className="field-label">Your email</label>
              <input className="input" type="email" placeholder="you@example.com" value={c.email} onChange={up('email')} />
              {cErr.email && <span className="err-text">{cErr.email}</span>}
            </div>
            <div className="field">
              <label className="field-label">Subject</label>
              <select className="select" value={c.subject} onChange={up('subject')}>
                <option>Order question</option>
                <option>Returns & exchanges</option>
                <option>Sizing & garment fit</option>
                <option>Private appointment</option>
              </select>
              {cErr.subject && <span className="err-text">{cErr.subject}</span>}
            </div>
            <div className="field">
              <label className="field-label">Message</label>
              <textarea className="textarea" placeholder="How can our concierge assist?" value={c.message} onChange={up('message')} />
              {cErr.message && <span className="err-text">{cErr.message}</span>}
            </div>
            <Button type="submit" variant="primary" block>
              Send message
            </Button>
          </form>
        )}
      </section>
    </PageShell>
  );
}

export function FaqPage() {
  return (
    <PageShell title="Frequently asked questions" sub="Shipping, garment sizing, returns, and atelier care.">
      <section className="section-tight" style={{ maxWidth: 860 }}>
        <FaqList items={FAQ_DATA} />
        <div className="card mt-3 flex-between">
          <div>
            <b className="mb-1" style={{ display: 'block' }}>
              Need personal sizing advice?
            </b>
            <span className="muted small">Our client concierge responds in under 2 hours.</span>
          </div>
          <Button to="/contact" variant="ghost">
            Contact concierge
          </Button>
        </div>
      </section>
    </PageShell>
  );
}

export function ShippingPage() {
  const { threshold, standardFee, expressFee, storeSettings } = useStore();
  return (
    <PageShell title="Shipping & Returns" sub="Insured courier delivery and effortless 30-day exchanges.">
      <section className="section-tight" style={{ maxWidth: 740 }}>
        <div className="sec-kicker">Courier Tiers</div>
        <table className="table mb-3">
          <thead>
            <tr>
              <th>Method</th>
              <th>Rate</th>
              <th>Transit Window</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Standard Courier</b></td>
              <td className="muted">Complimentary over {money(threshold)} · else {money(standardFee)}</td>
              <td className="muted">3–5 business days</td>
            </tr>
            <tr>
              <td><b>DHL Express Priority</b></td>
              <td className="muted">{money(expressFee)} flat</td>
              <td className="muted">1–2 business days</td>
            </tr>
            <tr>
              <td><b>International Insured</b></td>
              <td className="muted">{money(35)} flat</td>
              <td className="muted">7–14 business days</td>
            </tr>
          </tbody>
        </table>
        <div className="sec-kicker mt-3">Returns & Exchanges</div>
        <p className="muted mb-2">
          Return any unworn item within {storeSettings.returns || 30} days in original garment packaging. We provide a
          prepaid return courier label with every order — zero restocking fees.
        </p>
        <p className="muted mb-3">
          Size exchanges dispatch immediately upon courier scan. Track every step from your{' '}
          <Link to="/account/orders" style={{ textDecoration: 'underline', color: 'var(--nm-ink)' }}>
            client account
          </Link>
          .
        </p>
        <Button to="/shop" variant="primary">
          Start shopping
        </Button>
      </section>
    </PageShell>
  );
}

export function LegalPage({ title }) {
  return (
    <PageShell title={title}>
      <section className="section-tight" style={{ maxWidth: 720 }}>
        <p className="muted">Last updated: December 2026.</p>
        <p className="mt-2">
          BASE - بيز operates this storefront experience locally in your browser. No real payment charges occur and
          client orders, wishlists, and preferences remain stored securely on your device.
        </p>
        <p className="mt-2">
          Editorial imagery and garment specifications represent the BASE Fall / Winter 26 collection showcase.
        </p>
      </section>
    </PageShell>
  );
}

export function NotFoundPage() {
  return (
    <div className="nf">
      <div className="nf-code">404</div>
      <h1 className="nf-title">This page wandered off.</h1>
      <p className="nf-sub">The link may be outdated or the piece has moved. Let us guide you back.</p>
      <div className="hero-actions" style={{ justifyContent: 'center' }}>
        <Button to="/" variant="primary">
          Back home
        </Button>
        <Button to="/shop" variant="ghost">
          Shop the collection
        </Button>
      </div>
    </div>
  );
}
