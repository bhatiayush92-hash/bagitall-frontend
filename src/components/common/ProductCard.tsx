import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  variant?: 'light' | 'dark';
}

export default function ProductCard({ product, variant = 'light' }: ProductCardProps) {
  const isSold = product.status === 'SOLD';
  const isDark = variant === 'dark';

  return (
    <Link
      href={`/product/${product.slug}`}
      className={`product-card ${isSold ? 'product-card--sold' : ''} ${isDark ? 'rk-card' : ''}`}
      style={isDark ? { background: '#1a2332', borderColor: 'rgba(255,255,255,0.08)' } : undefined}
    >
      <div className="product-card__img-wrap">
        {product.images.length > 0 ? (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="product-card__img-placeholder">
            <span>{isDark ? 'Upcycled Piece' : '1-of-1'}</span>
          </div>
        )}
        {!isSold && (
          <div className="product-card__tag">
            {isDark ? 'REकलture' : 'Only 1 Available'}
          </div>
        )}
        {isSold && (
          <div className="sold-overlay">
            <span>Sold. Forever.</span>
          </div>
        )}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <div className="product-card__footer">
          <span className="product-card__price" style={isDark ? { color: '#dfc48a' } : undefined}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <div className={`product-card__cta ${isDark ? 'rk-cta' : ''}`}>
            {isSold ? 'Sold' : isDark ? 'Claim This Art' : 'View Piece'}
          </div>
        </div>
      </div>
    </Link>
  );
}
