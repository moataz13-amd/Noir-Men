import { useState } from 'react';
import { Panel, StatCard, BarChart, Donut } from '../../components/admin/AdminBits';
import { money } from '../../utils/helpers';

const TRAFFIC = [
  { label: 'M', value: 40 }, { label: 'T', value: 58 }, { label: 'W', value: 62 },
  { label: 'T', value: 71 }, { label: 'F', value: 84 }, { label: 'S', value: 90 }, { label: 'S', value: 66 },
];

const CHANNELS = [
  { name: 'Organic', value: 46, color: '#0c0c0b' },
  { name: 'Social', value: 28, color: '#6b6b66' },
  { name: 'Email', value: 16, color: '#a3a39c' },
  { name: 'Paid ads', value: 10, color: '#d4d4cd' },
];

const TOP = [
  { slug: 'biker-leather-jacket', name: 'Biker Leather Jacket', views: 12400, cart: 812, conv: 6.5 },
  { slug: 'heavyweight-hoodie', name: 'Heavyweight Hoodie', views: 11200, cart: 690, conv: 6.2 },
  { slug: 'court-low-sneaker', name: 'Court Low Sneaker', views: 10400, cart: 520, conv: 5.0 },
  { slug: 'essential-oxford-shirt', name: 'Essential Oxford Shirt', views: 8900, cart: 418, conv: 4.7 },
];

export default function AnalyticsPage() {
  const [range, setRange] = useState('30d');
  return (
    <>
      <div className="flex-between mb-2">
        <p className="muted small">Live traffic, engagement and conversion — updated every 5 minutes.</p>
        <div className="segment">
          {['7d', '30d', '90d'].map((r) => (
            <button key={r} className={range === r ? 'on' : ''} onClick={() => setRange(r)}>{r.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div className="kpis">
        <StatCard label="Sessions" value="86,412" delta="9.2%" up />
        <StatCard label="Unique visitors" value="54,308" delta="6.1%" up />
        <StatCard label="Add to cart" value="4,120" delta="3.4%" up />
        <StatCard label="Bounce rate" value="34.8%" delta="1.2%" up />
      </div>
      <div className="admin-cards">
        <Panel title={`Traffic — last ${range}`}>
          <BarChart data={TRAFFIC} />
        </Panel>
        <Panel title="Acquisition channels">
          <Donut value="86k" label="sessions" segs={CHANNELS} />
        </Panel>
      </div>
      <div className="admin-cards mt-3">
        <Panel title="Top products by engagement">
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead><tr><th>Product</th><th>Views</th><th>Add to cart</th><th>Conv.</th></tr></thead>
              <tbody>
                {TOP.map((p) => (
                  <tr key={p.slug}>
                    <td><b>{p.name}</b></td>
                    <td className="muted">{p.views.toLocaleString()}</td>
                    <td className="muted">{p.cart}</td>
                    <td><span className="status status-ok">{p.conv}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Conversion funnel">
          <div className="sold-line"><span>Session → Product view</span><b>41%</b></div>
          <div className="sold-line"><span>Product view → Add to cart</span><b>18%</b></div>
          <div className="sold-line"><span>Add to cart → Checkout</span><b>52%</b></div>
          <div className="sold-line"><span>Checkout → Purchase</span><b>68%</b></div>
          <div className="sold-line" style={{ borderTop: '1px solid var(--nm-line)', paddingTop: 10 }}><span>Final conversion</span><b className="status status-ok">3.9%</b></div>
        </Panel>
      </div>
      <div className="mt-3">
        <Panel title="Insights">
          <div className="notice notice-info">
            <span>✦</span>
            <span>Jackets convert <b>2.1×</b> better than category average after the homepage editorial slot was added last week. Consider promoting the car coat in the next email drop.</span>
          </div>
        </Panel>
      </div>
    </>
  );
}

export { money };