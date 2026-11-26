import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface RedirectLocation {
  pathname: string;
  search?: string;
  hash?: string;
}

interface LocationState {
  from?: RedirectLocation;
}

function isRedirectLocation(value: unknown): value is RedirectLocation {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as Record<string, unknown>).pathname === 'string'
  );
}

function getRedirectPath(state: unknown): string {
  if (
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    isRedirectLocation((state as LocationState).from)
  ) {
    const from = (state as LocationState).from;
    if (from) {
      return `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`;
    }
  }
  return '/';
}

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = getRedirectPath(location.state);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!username.trim()) {
      setErrorMessage('Vui lòng nhập tên đăng nhập.');
      return;
    }

    const success = login(username, password);
    if (!success) {
      setErrorMessage('Mật khẩu không đúng. Vui lòng thử lại (mật khẩu: 123456).');
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="page-section auth-section">
      <div className="auth-card">
        <h1 className="page-title">Đăng nhập</h1>
        <p className="page-subtitle">
          Đăng nhập để tiếp tục thanh toán đơn hàng của bạn.
        </p>

        {redirectTo !== '/' && (
          <div className="info-banner">
            Bạn cần đăng nhập để truy cập trang <strong>{redirectTo}</strong>.
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Tên đăng nhập
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              placeholder="Nhập tên của bạn (vd: nguyenvana)"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Nhập mật khẩu (123456)"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage && (
            <p className="form-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block">
            Đăng nhập
          </button>
        </form>

        <p className="auth-hint">
          Gợi ý đăng nhập giả lập: nhập tên bất kỳ và mật khẩu là <code>123456</code>.
        </p>
      </div>
    </section>
  );
}
