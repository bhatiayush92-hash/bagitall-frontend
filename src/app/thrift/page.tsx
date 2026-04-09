import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/common/ProductCard';
import { getProductsByType } from '@/data/products';

export const metadata = {
  title: 'Thrift Collection | Bag It All',
  description: 'Explore our curated drop of 1-of-1 thrifted pieces. Once they\'re gone, they\'re gone forever.',
};

export default function ThriftPage() {
  const products = getProductsByType('THRIFT');

  return (
    <>
      <Navbar />
      <main className="gallery-main" style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f3f1ed 100%)' }}>
        <header className="listing-header">
          <div className="listing-header__grid" />
          <div className="container listing-header__content">
            <Link href="/gallery" className="back-link">← Back to Gallery</Link>
            <h1 className="listing-header__title font-display">Thrift Collection</h1>
            <p className="listing-header__sub">
              A curated selection of handpicked, pre-loved pieces. Each item is unique — a 1-of-1 treasure waiting for its next chapter.
            </p>
            <div className="listing-header__pill">
              <span className="listing-pulse" />
              Live Drop: Only 1 of Each Available
            </div>
          </div>
        </header>

        <section className="section">
          <div className="container">
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} variant="light" />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
