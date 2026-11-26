import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { ProductCard } from '../components/ProductCard';
import {
  fetchProducts,
  selectAllProducts,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';

export function HomePage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) {
      return products;
    }
    return products.filter((product) =>
      product.title.toLowerCase().includes(normalized)
    );
  }, [products, searchQuery]);

  return (
    <section className="page-section">
      <div className="home-toolbar">
        <div>
          <h1 className="page-title">Sản phẩm nổi bật</h1>
          <p className="page-subtitle">
            Khám phá các sản phẩm chất lượng từ ShopMini
          </p>
        </div>

        <div className="search-box">
          <input
            type="search"
            className="search-input"
            placeholder="Tìm kiếm sản phẩm theo tên..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Tìm kiếm sản phẩm theo tên"
          />
        </div>
      </div>

      {status === 'loading' && (
        <div className="status-box" role="status">
          <div className="spinner" aria-hidden="true" />
          <p>Đang tải danh sách sản phẩm...</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="status-box status-error" role="alert">
          <p>{error ?? 'Không thể tải danh sách sản phẩm.'}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void dispatch(fetchProducts())}
          >
            Thử lại
          </button>
        </div>
      )}

      {status === 'succeeded' && (
        <>
          <p className="results-count">
            Hiển thị <strong>{filteredProducts.length}</strong> / {products.length} sản phẩm
          </p>

          {filteredProducts.length === 0 ? (
            <div className="status-box">
              <p>Không tìm thấy sản phẩm nào phù hợp với từ khóa "{searchQuery}".</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSearchQuery('')}
              >
                Xóa bộ lọc tìm kiếm
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
