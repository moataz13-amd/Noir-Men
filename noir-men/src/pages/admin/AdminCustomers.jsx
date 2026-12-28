import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MOCK_CUSTOMERS } from '../../data/mock';
import { useStore } from '../../context/StoreContext';
import { Pagination } from '../../components/ui/UI';
import { IconSearch } from '../../components/ui/Icons';
import { STATUS_BADGE } from '../../components/admin/AdminBits';
import { money, formatDate } from '../../utils/helpers';

export function AdminCustomers() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    if (!q) return MOCK_CUSTOMERS;
    return MOCK_CUSTOMERS.filter((c) => (c.name + c.email).toLowerCase().includes(q.toLowerCase()));
  }, [q]);

  return (
    <>
      <div className="toolbar">
        <p className="muted small">{filtered.length} registered clients</p>
        <div className="searchbox grow">
          <span className="searchbox-ico">
            <IconSearch size={15} />
          </span>
          <input
            className="input"
            placeholder="Search customers…"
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
                <th>Customer</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Orders</th>
                <th>Lifetime</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice((page - 1) * 8, page * 8).map((c) => (
                <tr key={c.id}>
                  <td>
                    <span className="prod-cell">
                      <img className="thumb-avatar" src={c.avatar} alt="" />
                      <b>{c.name}</b>
                    </span>
                  </td>
                  <td className="muted">{c.email}</td>
                  <td className="muted">{formatDate(c.since)}</td>
                  <td className="muted">{c.orders}</td>
                  <td><b>{money(c.spent)}</b></td>
                  <td>{STATUS_BADGE(c.status)}</td>
                  <td><Link className="btn btn-text" to={`/admin/customers/${c.id}`}>View</Link></td>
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

export function AdminCustomerDetail() {
  const { id } = useParams();
  const { orders: allOrders } = useStore();
  const customer = MOCK_CUSTOMERS.find((c) => c.id === Number(id));
  const orders = allOrders.filter((o) => o.customer === customer?.name);

  if (!customer) return <div className="empty"><h3 className="empty-title">Customer not found</h3></div>;

  return (
    <>
      <div className="flex-between mb-3">
        <div>
          <h3 style={{ fontFamily: 'var(--nm-serif)', fontWeight: 400, fontSize: 28 }}>{customer.name}</h3>
          <p className="muted small">{customer.email} · Member since {formatDate(customer.since)}</p>
        </div>
        <div className="flex-center">
          <span>{STATUS_BADGE(customer.status)}</span>
        </div>
      </div>
      <div className="kpis" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi"><div className="kpi-label">Total orders</div><div className="kpi-value">{customer.orders}</div></div>
        <div className="kpi"><div className="kpi-label">Lifetime spent</div><div className="kpi-value">{money(customer.spent)}</div></div>
        <div className="kpi"><div className="kpi-label">Avg. order</div><div className="kpi-value">{money(Math.round(customer.spent / customer.orders))}</div></div>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><Link to={`/admin/orders/${o.id}`}><b>{o.id}</b></Link></td>
                  <td className="muted">{formatDate(o.date)}</td>
                  <td>{STATUS_BADGE(o.status)}</td>
                  <td><b>{money(o.total)}</b></td>
                  <td><Link className="btn btn-text" to={`/admin/orders/${o.id}`}>Manage</Link></td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="muted" style={{ padding: 40, textAlign: 'center' }}>
                    No matching orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
