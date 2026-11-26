import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
  updateQuantity,
} from '../features/cart/cartSlice';

export function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const items = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  if (items.length === 0) {
    return (
      <section className="page-section status-box">
        <h1 className="page-title">Giỏ hàng trống</h1>
        <p className="page-subtitle">
          Bạn chưa thêm sản phẩm nào vào giỏ hàng.
        </p>
        <Link to="/" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="cart-header">
        <h1 className="page-title">Giỏ hàng ({totalQuantity} sản phẩm)</h1>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => dispatch(clearCart())}
        >
          Xóa toàn bộ giỏ
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <article key={item.product.id} className="cart-item">
              <Link
                to={`/products/${item.product.id}`}
                className="cart-item-image-wrap"
              >
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="cart-item-image"
                />
              </Link>

              <div className="cart-item-info">
                <Link
                  to={`/products/${item.product.id}`}
                  className="cart-item-title"
                >
                  {item.product.title}
                </Link>
                <p className="cart-item-unit-price">
                  Đơn giá: ${item.product.price.toFixed(2)}
                </p>

                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.product.id,
                            quantity: item.quantity - 1,
                          })
                        )
                      }
                      aria-label={`Giảm số lượng ${item.product.title}`}
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.product.id,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                      aria-label={`Tăng số lượng ${item.product.title}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(removeFromCart(item.product.id))}
                  >
                    Xóa
                  </button>
                </div>
              </div>

              <div className="cart-item-subtotal">
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2 className="summary-title">Tóm tắt đơn hàng</h2>
          <div className="summary-row">
            <span>Tổng số lượng:</span>
            <strong>{totalQuantity} sản phẩm</strong>
          </div>
          <div className="summary-row summary-total">
            <span>Tổng tiền:</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => navigate('/checkout')}
          >
            Tiến hành thanh toán
          </button>

          <Link to="/" className="btn btn-outline btn-block">
            Tiếp tục mua sắm
          </Link>
        </aside>
      </div>
    </section>
  );
}
