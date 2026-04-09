import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/common/ProductCard';
import { getProductsByType } from '@/data/products';

export const metadata = {
  title: 'REकलture Collection | Handcrafted Upcycled Art',
  description: 'Wearable art from tomorrow\'s waste. Explore our 1-of-1 upcycled pieces by REकलture.',
};

export default function RekalturePage() {
  const products = getProductsByType('REKALTURE');

  return (
    <>
      <Navbar />
      <main className="gallery-main" style={{ background: '#0f1419' }}>
        <header className="rk-header">
          <div className="rk-header__bg" />
          <div className="container rk-header__content">
            <Link href="/gallery" className="back-link">← Back to Gallery</Link>
            <div className="rk-header__logo">
              <Image src="/logo-rekalture.jpg" alt="REकलture" width={64} height={64} style={{ borderRadius: '50%' }} />
            </div>
            <h1 className="rk-header__title font-display">REकलture</h1>
            <p className="rk-header__sub">
              Wearable art handcrafted from discarded fabrics. Blending tradition, sustainability, and 1-of-1 exclusivity.
            </p>
            <div className="rk-header__pills">
              <span className="rk-pill">🧵 Handcrafted</span>
              <span className="rk-pill">♻️ Zero Waste</span>
              <span className="rk-pill">🎨 1-of-1 Art</span>
            </div>
          </div>
        </header>

        <section className="section">
          <div className="container">
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} variant="dark" />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
