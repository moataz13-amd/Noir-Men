import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/helpers';

export function StatCard({ label, value, delta, up }) {
  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {delta && (
        <div className={`kpi-delta ${up ? 'up' : 'down'}`}>
          {up ? '▲' : '▼'} {delta} <span>vs last month</span>
        </div>
      )}
    </div>
  );
}

export function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="chart-bars">
      {data.map((d, i) => (
        <div className="bar" key={i}>
          <div className="track">
            <div className={`fill ${i === data.length - 1 ? 'hi' : ''}`} style={{ height: `${(d.value / max) * 100}%` }} title={money(d.value)} />
          </div>
          <span className="lbl">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ value, label, segs }) {
  const total = segs.reduce((s, x) => s + x.value, 1);
  let acc = 0;
  const stops = segs.map((s) => {
    const from = (acc / total) * 360;
    acc += s.value;
    const to = (acc / total) * 360;
    return `${s.color} ${from}deg ${to}deg`;
  });
  return (
    <div>
      <div className="donut" style={{ background: `conic-gradient(${stops.join(', ')})` }}>
        <div className="donut-inner">
          <b>{value}</b>
          <small>{label}</small>
        </div>
      </div>
      <ul className="legend">
        {segs.map((s) => (
          <li key={s.name}>
            <i style={{ background: s.color }} /> {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Panel({ title, action, children }) {
  return (
    <div className="card">
      <div className="panel-head">
        <span className="panel-title2">{title}</span>
        {action}
      </div>
      {children}
    </div>
  );
}

/* Reusable table primitives for the admin console */
export function Th({ children, className }) {
  return <th className={className}>{children}</th>;
}

export const STATUS_BADGE = (status) => (
  <span
    className={`status ${
      status === 'Active' || status === 'Approved' || status === 'Delivered' || status === 'Published'
        ? 'status-ok'
        : status === 'Pending' || status === 'Processing' || status === 'Shipped' || status === 'Draft' || status === 'Low'
        ? 'status-warn'
        : status === 'Cancelled' || status === 'Rejected' || status === 'Out of stock'
        ? 'status-err'
        : 'status-nut'
    }`}
  >
    ● {status}
  </span>
);

export function useAdmin() {
  return useStore();
}

export { useStore, money };