import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { useAuth } from '../contexts/AuthContext';
import {
  clearCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
} from '../features/cart/cartSlice';

interface OrderSummarySnapshot {
  totalQuantity: number;
  totalPrice: number;
  customerName: string;
}

export function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { user } = useAuth();

  const items = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  const [fullName, setFullName] = useState(user?.username ?? '');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [completedOrder, setCompletedOrder] =
    useState<OrderSummarySnapshot | null>(null);

  const handlePlaceOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      return;
    }

    setCompletedOrder({
      totalQuantity,
      totalPrice,
      customerName: fullName.trim() || user?.username || 'Khách hàng',
    });
    dispatch(clearCart());
  };

  if (completedOrder) {
    return (
      <section className="page-section status-box status-success" role="status">
        <div className="success-icon" aria-hidden="true">
          ✅
        </div>
        <h1 className="page-title">Đặt hàng thành công!</h1>
        <p>
          Cảm ơn <strong>{completedOrder.customerName}</strong> đã đặt hàng tại ShopMini.
        </p>
        <p>
          Đơn hàng gồm <strong>{completedOrder.totalQuantity}</strong> sản phẩm với tổng giá trị{' '}
          <strong>${completedOrder.totalPrice.toFixed(2)}</strong> đã được ghi nhận và giỏ hàng đã được xóa.
        </p>
        <Link to="/" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="page-section status-box">
        <h1 className="page-title">Thanh toán</h1>
        <p>Giỏ hàng của bạn đang trống, chưa có sản phẩm để thanh toán.</p>
        <Link to="/" className="btn btn-primary">
          Chọn mua sản phẩm
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <h1 className="page-title">Thanh toán đơn hàng</h1>
      <p className="page-subtitle">
        Xin chào <strong>{user?.username}</strong>, vui lòng kiểm tra thông tin trước khi đặt hàng.
      </p>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2 className="summary-title">Thông tin giao hàng</h2>

          <div className="form-group">
            <label htmlFor="checkout-name" className="form-label">
              Người nhận hàng
            </label>
            <input
              id="checkout-name"
              type="text"
              className="form-input"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Họ và tên người nhận"
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkout-phone" className="form-label">
              Số điện thoại
            </label>
            <input
              id="checkout-phone"
              type="tel"
              className="form-input"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Ví dụ: 0901234567"
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkout-address" className="form-label">
              Địa chỉ giao hàng
            </label>
            <textarea
              id="checkout-address"
              className="form-input form-textarea"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành..."
              rows={3}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Đặt hàng
          </button>
        </form>

        <aside className="cart-summary">
          <h2 className="summary-title">Đơn hàng của bạn</h2>
          <ul className="checkout-item-list">
            {items.map((item) => (
              <li key={item.product.id} className="checkout-item-row">
                <span className="checkout-item-name">
                  {item.product.title} × {item.quantity}
                </span>
                <strong>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </strong>
              </li>
            ))}
          </ul>

          <div className="summary-row">
            <span>Tổng số lượng:</span>
            <strong>{totalQuantity}</strong>
          </div>
          <div className="summary-row summary-total">
            <span>Tổng thanh toán:</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
