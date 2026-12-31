import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button } from '../../components/ui/UI';
import { BrandLogo } from '../../components/ui/Icons';
import { isEmail } from '../../utils/helpers';

export default function AuthPage() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const mode =
    pathname === '/register'
      ? 'register'
      : pathname === '/forgot-password'
      ? 'forgot'
      : params.get('mode') || 'login';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login, notify } = useStore();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (mode === 'register' && !name.trim()) err.name = 'Enter your full name';
    if (!email.trim()) err.email = 'Enter your email';
    else if (!isEmail(email)) err.email = 'Enter a valid email';
    if (!password) err.password = 'Enter a password';
    else if (password.length < 6) err.password = 'Password must be at least 6 characters';
    setErrors(err);
    if (Object.keys(err).length) return;
    const displayName = name || email.split('@')[0];
    login(displayName, email);
    navigate(params.get('redirect') || '/account');
  };

  if (mode === 'forgot') {
    return (
      <AuthShell title="Reset your password" sub="Enter your email and we will send you a secure reset link.">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.trim()) return setErrors({ email: 'Enter your email' });
            if (!isEmail(email)) return setErrors({ email: 'Enter a valid email' });
            notify('Reset link sent — check your inbox');
            navigate('/login');
          }}
          noValidate
        >
          <div className="field">
            <label className="field-label">Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({});
              }}
              placeholder="you@example.com"
            />
            {errors.email && <span className="err-text">{errors.email}</span>}
          </div>
          <Button type="submit" variant="primary" block>
            Send reset link
          </Button>
        </form>
        <p className="auth-alt">
          <Link to="/login">← Back to sign in</Link>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={mode === 'register' ? 'Create your account' : 'Welcome back'}
      sub={
        mode === 'register'
          ? 'Join the BASE atelier for saved measurements, wishlists, and private drops.'
          : 'Sign in to track orders, manage your profile, and check out faster.'
      }
    >
      <form onSubmit={submit} noValidate>
        {mode === 'register' && (
          <div className="field">
            <label className="field-label">Full name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors({ ...errors, name: '' });
              }}
              placeholder="Karim El-Masry"
            />
            {errors.name && <span className="err-text">{errors.name}</span>}
          </div>
        )}
        <div className="field">
          <label className="field-label">Email</label>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: '' });
            }}
            placeholder="you@example.com"
          />
          {errors.email && <span className="err-text">{errors.email}</span>}
        </div>
        <div className="field">
          <label className="field-label">Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: '' });
            }}
            placeholder="••••••••"
          />
          {errors.password && <span className="err-text">{errors.password}</span>}
        </div>
        {mode !== 'register' && (
          <div className="flex-between mb-2">
            <Link to="/forgot-password" className="muted small" style={{ textDecoration: 'underline' }}>
              Forgot password?
            </Link>
            <label className="check" style={{ fontSize: 13 }}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
          </div>
        )}
        <Button type="submit" variant="primary" block size="lg">
          {mode === 'register' ? 'Create account' : 'Sign in'}
        </Button>
      </form>

      {mode === 'login' && (
        <Button
          type="button"
          variant="ghost"
          block
          className="mt-2"
          onClick={() => {
            login('Karim Mansour', 'karim@basemen.com');
            navigate('/account');
          }}
        >
          Instant Demo Client Sign-In
        </Button>
      )}

      <p className="auth-alt">
        {mode === 'register' ? (
          <>
            Already have an account? <Link to="/login">Sign in</Link>
          </>
        ) : (
          <>
            New to BASE? <Link to="/register">Create an account</Link>
          </>
        )}
      </p>
    </AuthShell>
  );
}

function AuthShell({ title, sub, children }) {
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="mb-3" style={{ textAlign: 'center' }}>
          <div className="nm-logo" style={{ justifyContent: 'center' }}>
            <BrandLogo height={26} />
          </div>
          <h2 className="mt-2" style={{ fontFamily: 'var(--nm-serif)', fontWeight: 400, fontSize: 28 }}>
            {title}
          </h2>
          <p className="muted small" style={{ marginTop: 6 }}>
            {sub}
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
