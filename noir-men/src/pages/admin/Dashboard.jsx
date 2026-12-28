import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { StatCard, Panel, BarChart, Donut, STATUS_BADGE } from '../../components/admin/AdminBits';
import { MOCK_CUSTOMERS } from '../../data/mock';
import { money, formatDate } from '../../utils/helpers';

const REVENUE = [
  { label: 'Jul', value: 8400 },
  { label: 'Aug', value: 9800 },
  { label: 'Sep', value: 11200 },
  { label: 'Oct', value: 10600 },
  { label: 'Nov', value: 13200 },
  { label: 'Dec', value: 15600 },
];

export default function Dashboard() {
  const { orders, products, wishlist } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0) * 3.2;
  const lowStock = products.filter((p) => p.stock < 30);

  return (
    <>
      <div className="kpis">
        <StatCard label="Revenue" value={money(revenue)} delta="8.4%" up />
        <StatCard label="Orders" value={orders.length} delta="12.1%" up />
        <StatCard label="Avg. order value" value={money(revenue / Math.max(orders.length, 1))} delta="2.3%" up />
        <StatCard label="Conversion" value="3.9%" delta="0.4%" up />
      </div>

      <div className="admin-cards">
        <Panel title="Revenue — last 6 months">
          <BarChart data={REVENUE} />
        </Panel>
        <Panel title="Catalog distribution">
          <Donut
            value={String(products.length)}
            label="pieces"
            segs={[
              { name: 'Jackets', value: products.filter((p) => p.category === 'Jackets').length || 4, color: '#0c0c0b' },
              { name: 'Shirts & Polos', value: products.filter((p) => ['Shirts', 'Polo'].includes(p.category)).length || 5, color: '#67655f' },
              { name: 'Denim & Trousers', value: products.filter((p) => ['Jeans', 'Trousers'].includes(p.category)).length || 6, color: '#9c9990' },
              { name: 'Knitwear & Tees', value: products.filter((p) => ['Knitwear', 'T-Shirts'].includes(p.category)).length || 5, color: '#d4d1c9' },
            ]}
          />
        </Panel>
      </div>

      <div className="admin-cards mt-3">
        <Panel
          title="Recent orders"
          action={<Link className="btn btn-text" to="/admin/orders">View all</Link>}
        >
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id}>
                    <td><Link to={`/admin/orders/${o.id}`}><b>{o.id}</b></Link></td>
                    <td>{o.customer}</td>
                    <td className="muted">{formatDate(o.date)}</td>
                    <td>{STATUS_BADGE(o.status)}</td>
                    <td><b>{money(o.total)}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Low stock alerts"
          action={<Link className="btn btn-text" to="/admin/inventory">Manage</Link>}
        >
          {lowStock.slice(0, 5).map((p) => (
            <div className="cd-row" key={p.slug}>
              <img className="cd-img" src={p.img} alt={p.name} />
              <div>
                <div className="cd-name">{p.name}</div>
                <div className="cd-var">{p.stock === 0 ? 'Out of stock' : `${p.stock} units left`}</div>
              </div>
              <Link className="btn btn-text" to={`/admin/products/${p.slug}/edit`}>Restock</Link>
            </div>
          ))}
        </Panel>
      </div>

      <div className="admin-cards mt-3" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Panel title="Clientele">
          <div className="flex-between" style={{ borderBottom: '1px solid var(--nm-grid)', padding: '12px 0' }}>
            <span>{MOCK_CUSTOMERS.length} active accounts</span>
            <span className="status status-ok">▲ 18%</span>
          </div>
          <div className="flex-between" style={{ paddingTop: 14 }}>
            <span>Lifetime clients</span>
            <b>68,412</b>
          </div>
        </Panel>
        <Panel title="Wishlist engagement">
          <div className="flex-between" style={{ borderBottom: '1px solid var(--nm-grid)', padding: '12px 0' }}>
            <span>Saved pieces (session)</span>
            <b>{wishlist.length}</b>
          </div>
          <div className="flex-between" style={{ paddingTop: 14 }}>
            <span>Save-to-bag rate</span>
            <b className="status status-ok">▲ 24%</b>
          </div>
        </Panel>
      </div>
    </>
  );
}
