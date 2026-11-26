import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import {
  fetchProducts,
  selectProductById,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const productId = Number(id);
  const isValidId = Boolean(id) && Number.isInteger(productId) && productId > 0;

  const product = useAppSelector((state) =>
    isValidId ? selectProductById(state, productId) : undefined
  );
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (isValidId && status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [dispatch, isValidId, status]);

  if (!isValidId) {
    return (
      <section className="page-section status-box">
        <h1>Mã sản phẩm không hợp lệ</h1>
        <Link to="/" className="btn btn-primary">
          Quay lại trang chủ
        </Link>
      </section>
    );
  }

  if (status === 'loading' || (status === 'idle' && !product)) {
    return (
      <section className="page-section status-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Đang tải thông tin sản phẩm...</p>
      </section>
    );
  }

  if (status === 'failed' && !product) {
    return (
      <section className="page-section status-box status-error" role="alert">
        <p>{error ?? 'Không thể tải thông tin sản phẩm.'}</p>
        <div className="action-row">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void dispatch(fetchProducts())}
          >
            Thử lại
          </button>
          <Link to="/" className="btn btn-outline">
            Về trang chủ
          </Link>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-section status-box">
        <h1>Không tìm thấy sản phẩm</h1>
        <p>Sản phẩm bạn đang tìm không tồn tại hoặc đã bị xóa.</p>
        <Link to="/" className="btn btn-primary">
          Quay lại trang chủ
        </Link>
      </section>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigate('/checkout');
  };

  return (
    <section className="page-section">
      <div className="breadcrumb">
        <Link to="/" className="back-link">
          ← Quay lại danh sách sản phẩm
        </Link>
      </div>

      <div className="detail-layout">
        <div className="detail-image-box">
          <img
            src={product.image}
            alt={product.title}
            className="detail-image"
          />
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>

          <div className="detail-quantity-row">
            <label htmlFor="detail-qty" className="quantity-label">
              Số lượng:
            </label>
            <div className="quantity-controls">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                aria-label="Giảm số lượng"
              >
                -
              </button>
              <input
                id="detail-qty"
                type="number"
                min={1}
                className="quantity-input"
                value={quantity}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (!Number.isNaN(next) && next >= 1) {
                    setQuantity(Math.floor(next));
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setQuantity((prev) => prev + 1)}
                aria-label="Tăng số lượng"
              >
                +
              </button>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className={`btn ${addedFeedback ? 'btn-success' : 'btn-primary'}`}
              onClick={handleAddToCart}
            >
              {addedFeedback ? 'Đã thêm vào giỏ ✓' : 'Thêm vào giỏ hàng'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleBuyNow}
            >
              Mua ngay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
