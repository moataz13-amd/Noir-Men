import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useEscape, useScrollLock } from '../../hooks/useLocalStorage';
import { useStore } from '../../context/StoreContext';
import { IconArrowLeft, IconArrowRight, IconClose } from './Icons';

/* ---------- Button (renders Link when `to` is given) ---------- */
export function Button({ to, variant = 'primary', size, block, className = '', children, ...rest }) {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`, block && 'btn-block', className]
    .filter(Boolean)
    .join(' ');
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Rating ---------- */
export function Rating({ value = 0, count }) {
  return (
    <div className="flex-center" style={{ gap: 6 }}>
      <span className="stars" aria-label={`${value.toFixed(1)} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= Math.round(value) ? '' : 'off'}>
            ★
          </span>
        ))}
      </span>
      {count != null && <span className="faint small">({count})</span>}
    </div>
  );
}

/* ---------- Quantity stepper ---------- */
export function Qty({ value, onChange, small }) {
  return (
    <div className="qty">
      <button type="button" className="qty-btn" onClick={() => onChange(value - 1)} aria-label="Decrease" style={small ? { height: 34, width: 32 } : null}>
        −
      </button>
      <span className="qty-num" style={small ? { width: 28 } : null}>{value}</span>
      <button type="button" className="qty-btn" onClick={() => onChange(value + 1)} aria-label="Increase" style={small ? { height: 34, width: 32 } : null}>
        +
      </button>
    </div>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, size = '', children }) {
  useScrollLock(open);
  useEscape(onClose, open);
  if (!open) return null;
  const content = (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${size ? `modal-${size}` : ''}`} role="dialog" aria-modal="true">
        {title && (
          <div className="modal-head">
            <h3>{title}</h3>
            <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
              <IconClose size={16} />
            </button>
          </div>
        )}
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}

/* ---------- Confirm dialog ---------- */
export function Confirm({ open, onCancel, onConfirm, title = 'Are you sure?', text = 'This action cannot be undone.', confirmLabel = 'Delete' }) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="muted">{text}</p>
      <div className="modal-actions">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

/* ---------- Empty state ---------- */
export function EmptyState({ icon, title = 'Nothing here yet', sub, action }) {
  return (
    <div className="empty">
      {icon && <div className="empty-ico">{icon}</div>}
      <h3 className="empty-title">{title}</h3>
      {sub && <p className="empty-sub">{sub}</p>}
      {action}
    </div>
  );
}

/* ---------- Accordion ---------- */
export function Accordion({ items, className = '' }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className={`acc ${className}`}>
      {items.map((it, idx) => (
        <div key={idx} className={`acc-item ${openIdx === idx ? 'open' : ''}`}>
          <button type="button" className="acc-head" onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}>
            {it.q}
            <span>+</span>
          </button>
          <div
            className="acc-body"
            style={{ maxHeight: openIdx === idx ? 360 : 0 }}
          >
            <div className="acc-inner">{it.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- FAQ accordion ---------- */
export function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-item-wrap">
      {items.map((it, i) => (
        <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
          <button type="button" className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
            {it.q} <span>+</span>
          </button>
          <div className="faq-a" style={{ maxHeight: open === i ? 240 : 0 }}>
            <div className="faq-a-inner">{it.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Breadcrumb ---------- */
export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span>{it.label}</span>}
          {i < items.length - 1 && <span className="sep">/</span>}
        </span>
      ))}
    </nav>
  );
}

/* ---------- Pagination ---------- */
export function Pagination({ page, pages, setPage }) {
  if (pages <= 1) return null;
  return (
    <div className="pagination">
      <button type="button" className="page-link" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page">
        <IconArrowLeft size={14} />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button type="button" key={n} className={`page-link ${n === page ? 'on' : ''}`} onClick={() => setPage(n)}>
          {n}
        </button>
      ))}
      <button type="button" className="page-link" disabled={page === pages} onClick={() => setPage(page + 1)} aria-label="Next page">
        <IconArrowRight size={14} />
      </button>
    </div>
  );
}

/* ---------- Badge helpers ---------- */
export function ProductBadges({ product }) {
  return (
    <div className="pcard-badges">
      {product.isSale && <span className="badge badge-sale">Sale</span>}
      {product.isNew && <span className="badge badge-new">New</span>}
      {product.isBest && !product.isSale && product.stock > 0 && <span className="badge badge-best">Signature</span>}
      {product.stock === 0 && <span className="badge badge-out">Sold Out</span>}
    </div>
  );
}

/* ---------- Toast viewport ---------- */
export function Toasts() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <button key={t.id} className={`toast ${t.tone}`} onClick={() => dismissToast(t.id)}>
          {t.message}
        </button>
      ))}
    </div>
  );
}

/* ---------- Scroll to top on navigation ---------- */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function useCountUp(target) {
  const [val, setVal] = useState(target);
  const ref = useRef(null);
  useEffect(() => {
    let start;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 900, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    ref.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(ref.current);
  }, [target]);
  return val;
}
