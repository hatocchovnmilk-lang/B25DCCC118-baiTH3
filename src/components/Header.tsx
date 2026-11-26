import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { selectCartTotalQuantity } from '../features/cart/cartSlice';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const totalQuantity = useAppSelector(selectCartTotalQuantity);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-logo">
          <span className="brand-icon" aria-hidden="true">
            🛍️
          </span>
          <span>ShopMini</span>
        </Link>

        <nav className="header-nav" aria-label="Điều hướng chính">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            Trang chủ
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `nav-link cart-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            <span>Giỏ hàng</span>
            <span className="cart-badge" aria-label={`Số lượng sản phẩm trong giỏ: ${totalQuantity}`}>
              {totalQuantity}
            </span>
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'
            }
          >
            {theme === 'light' ? '🌙 Tối' : '☀️ Sáng'}
          </button>

          {user ? (
            <div className="user-menu">
              <span className="user-greeting" title={user.username}>
                👤 {user.username}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
