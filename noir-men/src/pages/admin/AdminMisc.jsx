import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Button, Modal } from '../../components/ui/UI';
import { IconClose } from '../../components/ui/Icons';
import { STATUS_BADGE } from '../../components/admin/AdminBits';
import { isEmail, money } from '../../utils/helpers';

export function AdminSettings() {
  const { storeSettings, setStoreSettings, notify } = useStore();
  const [form, setForm] = useState(storeSettings);
  const [sErr, setSErr] = useState('');
  const [schErr, setSchErr] = useState('');

  const set = (k) => (e) =>
    setForm({
      ...form,
      [k]: typeof e === 'object' ? (e.target?.type === 'checkbox' ? e.target.checked : e.target.value) : e,
    });

  const posNum = (v) => v !== '' && Number.isFinite(Number(v)) && Number(v) > 0;

  const saveStore = () => {
    if (!form.storeName.trim()) return setSErr('Store name is required.');
    if (!isEmail(form.email)) return setSErr('Support email is invalid.');
    setSErr('');
    setStoreSettings(form);
    notify('Store settings updated');
  };

  const saveShipping = () => {
    if (!posNum(form.shippingThreshold) || !posNum(form.expressRate) || !posNum(form.flatRate) || !posNum(form.returns))
      return setSchErr('Shipping fields must be positive numbers.');
    setSchErr('');
    setStoreSettings(form);
    notify('Shipping rules updated');
  };

  return (
    <div className="admin-cards" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
      <div className="card">
        <h3 className="panel-title2 mb-2">Store details</h3>
        <div className="field"><label className="field-label">Store name</label><input className="input" value={form.storeName} onChange={set('storeName')} /></div>
        <div className="field"><label className="field-label">Tagline</label><input className="input" value={form.tagline} onChange={set('tagline')} /></div>
        <div className="flex-between" style={{ gap: 14 }}>
          <div className="field" style={{ flex: 1 }}>
            <label className="field-label">Currency</label>
            <select className="select" value={form.currency} onChange={set('currency')}>
              <option>EGP</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>
          <div className="field" style={{ flex: 1 }}>
            <label className="field-label">Timezone</label>
            <select className="select" value={form.timezone} onChange={set('timezone')}>
              <option>Africa/Cairo</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
            </select>
          </div>
        </div>
        {sErr && <p className="err-text mb-2">{sErr}</p>}
        <Button onClick={saveStore}>Save store details</Button>
      </div>
      <div className="card">
        <h3 className="panel-title2 mb-2">Shipping & returns</h3>
        <div className="field">
          <label className="field-label">Free shipping base ({money(Number(form.shippingThreshold) || 0)})</label>
          <input className="input" type="number" value={form.shippingThreshold} onChange={set('shippingThreshold')} />
        </div>
        <div className="field">
          <label className="field-label">Express courier base ({money(Number(form.expressRate) || 0)})</label>
          <input className="input" type="number" value={form.expressRate} onChange={set('expressRate')} />
        </div>
        <div className="field">
          <label className="field-label">Standard courier base ({money(Number(form.flatRate) || 0)})</label>
          <input className="input" type="number" value={form.flatRate} onChange={set('flatRate')} />
        </div>
        <div className="field">
          <label className="field-label">Return window (days)</label>
          <input className="input" type="number" value={form.returns} onChange={set('returns')} />
        </div>
        {schErr && <p className="err-text mb-2">{schErr}</p>}
        <Button onClick={saveShipping}>Save shipping rules</Button>
      </div>
      <div className="card">
        <h3 className="panel-title2 mb-2">Notifications</h3>
        <label className="check mb-2"><input type="checkbox" checked={form.newsletter} onChange={set('newsletter')} /> <span>Send new-order email to store owner</span></label>
        <label className="check mb-2"><input type="checkbox" checked={form.sms} onChange={set('sms')} /> <span>Low-stock SMS alerts</span></label>
        <div className="field"><label className="field-label">Support email</label><input className="input" type="email" value={form.email} onChange={set('email')} /></div>
        <div className="field"><label className="field-label">Support phone</label><input className="input" value={form.phone} onChange={set('phone')} /></div>
        <Button onClick={saveStore}>Save notifications</Button>
      </div>
    </div>
  );
}

const INITIAL_STAFF = [
  { id: 1, name: 'Anika Patel', email: 'anika@noirmen.com', role: 'Admin', status: 'Active', lastActive: '2026-12-27' },
  { id: 2, name: 'Liam Chen', email: 'liam@noirmen.com', role: 'Editor', status: 'Active', lastActive: '2026-12-26' },
  { id: 3, name: 'Maya Johnson', email: 'maya@noirmen.com', role: 'Contributor', status: 'Pending', lastActive: '' },
  { id: 4, name: 'Omar Farah', email: 'omar@noirmen.com', role: 'Viewer', status: 'Active', lastActive: '2026-12-25' },
];

export function AdminUsers() {
  const { notify } = useStore();
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [open, setOpen] = useState(false);
  const [invite, setInvite] = useState({ name: '', email: '', role: 'Editor' });
  const [err, setErr] = useState('');

  const sendInvite = (e) => {
    e.preventDefault();
    if (!invite.name.trim()) return setErr('Name is required.');
    if (!isEmail(invite.email)) return setErr('Valid email is required.');
    setErr('');
    setStaff([
      ...staff,
      { id: Date.now(), name: invite.name.trim(), email: invite.email.trim(), role: invite.role, status: 'Pending', lastActive: '' },
    ]);
    notify(`Invitation sent to ${invite.email}`);
    setInvite({ name: '', email: '', role: 'Editor' });
    setOpen(false);
  };

  return (
    <>
      <div className="toolbar">
        <p className="muted small">{staff.length} staff accounts</p>
        <Button variant="primary" className="btn-sm" onClick={() => setOpen(true)}>
          + Invite staff
        </Button>
      </div>
      <div className="card mb-3" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last active</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {staff.map((u) => (
                <tr key={u.id}>
                  <td><b>{u.name}</b></td>
                  <td className="muted">{u.email}</td>
                  <td><span className="chip">{u.role}</span></td>
                  <td>{STATUS_BADGE(u.status)}</td>
                  <td className="muted">{u.lastActive ? formatDate(u.lastActive) : '—'}</td>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn-icon-sm danger"
                        title="Remove"
                        onClick={() => {
                          setStaff(staff.filter((s) => s.id !== u.id));
                          notify(`${u.name} removed`, 'muted');
                        }}
                      >
                        <IconClose size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h3 className="panel-title2 mb-2">Roles & permissions</h3>
        <p className="muted small mb-2">Assign roles to control who can manage products, orders, customers and content.</p>
        <div>
          <div className="table-row"><b>Admin</b><span className="muted">Full access to store settings, billing, and staff.</span></div>
          <div className="table-row"><b>Editor</b><span className="muted">Can manage products, orders, customers, and content.</span></div>
          <div className="table-row"><b>Contributor</b><span className="muted">Can edit products and publish content drafts.</span></div>
          <div className="table-row" style={{ borderBottom: 0 }}><b>Viewer</b><span className="muted">Read-only access to the dashboard and reports.</span></div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Invite team member">
        <form onSubmit={sendInvite} noValidate>
          <div className="field">
            <label className="field-label">Full name</label>
            <input className="input" value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} placeholder="Tariq Hassan" />
          </div>
          <div className="field">
            <label className="field-label">Email</label>
            <input className="input" type="email" value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="tariq@noirmen.com" />
          </div>
          <div className="field">
            <label className="field-label">Role</label>
            <select className="select" value={invite.role} onChange={(e) => setInvite({ ...invite, role: e.target.value })}>
              <option>Admin</option>
              <option>Editor</option>
              <option>Contributor</option>
              <option>Viewer</option>
            </select>
          </div>
          {err && <p className="err-text mb-2">{err}</p>}
          <div className="modal-actions">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Send invite</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

function formatDate(d) {
  return d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
}
