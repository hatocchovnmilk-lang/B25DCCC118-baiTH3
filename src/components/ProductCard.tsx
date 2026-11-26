import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
      </Link>

      <div className="product-card-body">
        <span className="product-category">{product.category}</span>

        <h2 className="product-title">
          <Link to={`/products/${product.id}`} className="product-title-link">
            {product.title}
          </Link>
        </h2>

        <div className="product-card-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            type="button"
            className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'}`}
            onClick={handleAddToCart}
          >
            {added ? 'Đã thêm ✓' : 'Thêm vào giỏ'}
          </button>
        </div>
      </div>
    </article>
  );
}
