import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { getProductBySlug, products } from '@/data/products';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Not Found' };
  return {
    title: `${product.title} | Bag It All`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const isDark = product.type === 'REKALTURE';
  const isSold = product.status === 'SOLD';
  const backPath = isDark ? '/rekalture' : '/thrift';
  const instagramUrl = isDark
    ? 'https://www.instagram.com/rekalture'
    : 'https://www.instagram.com/bag_it_all._/';

  return (
    <>
      <Navbar />
      <main style={{
        paddingTop: '80px',
        minHeight: '100vh',
        background: isDark ? '#0f1419' : '#faf9f7',
        color: isDark ? '#fff' : '#1a1a1a',
      }}>
        <div className="container" style={{ maxWidth: '1000px', padding: '60px 24px 100px' }}>
          <Link href={backPath} className="back-link" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#6b7280' }}>
            ← Back to {isDark ? 'REकलture' : 'Thrift Collection'}
          </Link>

          <div className="product-detail-grid">
            {/* Image */}
            <div style={{
              position: 'relative', aspectRatio: '4/5', borderRadius: '16px', overflow: 'hidden',
              background: isDark ? '#1a2332' : '#f3f1ed',
            }}>
              {product.images.length > 0 ? (
                <Image src={product.images[0]} alt={product.title} fill style={{ objectFit: 'cover' }} sizes="50vw" priority />
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#9ca3af' }}>
                  No Image
                </div>
              )}
              {isSold && (
                <div className="sold-overlay"><span>Sold. Forever.</span></div>
              )}
            </div>

            {/* Info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="section-tag" style={{ color: '#c9a55c' }}>
                {isDark ? 'REकलture • In-House' : 'Thrift • 1-of-1'}
              </span>

              <h1 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: '16px', lineHeight: 1.2 }}>
                {product.title}
              </h1>

              <p style={{
                fontSize: '2rem', fontWeight: 700,
                color: isDark ? '#dfc48a' : '#a88940',
                marginBottom: '24px',
                fontFamily: '"Playfair Display", serif',
              }}>
                ₹{product.price.toLocaleString('en-IN')}
              </p>

              <p style={{
                fontSize: '1.05rem', lineHeight: 1.8,
                color: isDark ? 'rgba(255,255,255,0.7)' : '#6b7280',
                marginBottom: '32px',
              }}>
                {product.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '40px' }}>
                {[
                  isDark ? '♻️ Upcycled' : '🏷️ Pre-Loved',
                  '1️⃣ Only 1 Available',
                  isDark ? '🧵 Handcrafted' : '✅ Verified Authentic',
                ].map(tag => (
                  <span key={tag} style={{
                    padding: '8px 16px',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    background: isDark ? 'rgba(255,255,255,0.06)' : '#f3f1ed',
                    border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e2dc',
                    color: isDark ? 'rgba(255,255,255,0.7)' : '#6b7280',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {isSold ? (
                <div style={{
                  padding: '20px 32px',
                  background: isDark ? 'rgba(255,255,255,0.05)' : '#f3f1ed',
                  borderRadius: '12px',
                  textAlign: 'center',
                }}>
                  <p style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: '1.2rem', marginBottom: '8px', color: isDark ? '#fff' : '#1a1a1a' }}>
                    This piece has found its forever home.
                  </p>
                  <p style={{ fontSize: '0.85rem', color: isDark ? 'rgba(255,255,255,0.4)' : '#9ca3af' }}>
                    Every sold piece leaves our gallery permanently.
                  </p>
                </div>
              ) : (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{ textAlign: 'center', justifyContent: 'center' }}
                >
                  Claim This Piece via Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
