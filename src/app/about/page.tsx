import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Scissors, Recycle, Palette } from 'lucide-react';

const PILLARS = [
  { icon: Scissors, title: 'Handcrafted', desc: 'Every piece is made by hand, never mass-manufactured. True artisanal creation.' },
  { icon: Recycle, title: 'Zero Waste', desc: 'We use discarded fabrics that would otherwise end up in landfills. Nothing wasted.' },
  { icon: Palette, title: 'Wearable Art', desc: 'Each creation is a canvas that tells a cultural story. Wear your narrative.' },
];

export const metadata = {
  title: 'About Us | Bag It All',
  description: 'Learn the story behind Bag It All and REकलture: our crusade against fast fashion.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px', minHeight: '100vh', background: '#faf9f7' }}>
        {/* Header */}
        <section className="gallery-header">
          <div className="container gallery-header__content">
            <span className="gallery-header__eyebrow">The Manifesto</span>
            <h1 className="gallery-header__title" style={{ maxWidth: '800px', margin: '0 auto 24px' }}>
              BagItAll: <em>THE ARCHIVE TO THE ATELIER.</em>
            </h1>
            <p className="gallery-header__subtitle" style={{ fontSize: '1.1rem' }}>
              It started with Bag It All. A year spent digging through the forgotten, the vintage, and the rare.
              We became obsessed with the hunt — finding soul in second-hand pieces that the world had moved past.
            </p>
          </div>
        </section>

        {/* What is Bag It All */}
        <section className="section">
          <div className="container">
            <div className="about-bia__grid-v2">
              <div>
                <span className="section-tag">Who We Are</span>
                <h2 className="section-title">What is<br /><em className="font-editorial">Bag It All?</em></h2>
                <p className="about-bia__body">
                  Bag It All is not your average thrift store. We are a{' '}
                  <strong style={{ color: '#c9a55c', fontWeight: 700 }}>scarcity-driven digital gallery</strong>{' '}
                  built for the conscious generation — those who believe fashion should be intentional, rare, and meaningful.
                </p>
                <p className="about-bia__body">
                  We source the most unique pre-loved pieces and list them one at a time. No restocks. No duplicates.
                  When a piece is claimed, it leaves our gallery forever.
                </p>
                <Link href="/thrift" className="btn-primary" style={{ marginTop: '8px' }}>Shop Thrift Gallery →</Link>
              </div>
              <div className="about-bia__stats-v2">
                {[
                  { num: '1', label: 'Of Each Piece', desc: 'Every item is unique. Once sold, it\'s gone forever.' },
                  { num: '0', label: 'Restocks. Ever.', desc: 'True scarcity. Real exclusivity. No compromises.' },
                  { num: '100%', label: 'Sustainable', desc: 'Every piece breathes new life from forgotten fabric.', accent: true },
                ].map(({ num, label, desc, accent }) => (
                  <div key={label} className={`stat-card${accent ? ' stat-card--accent' : ''}`}>
                    <span className="stat-card__num">{num}</span>
                    <span className="stat-card__label">{label}</span>
                    <p className="stat-card__desc">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Wave */}
        <div className="wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 L0 60 Z" fill="#0f1419" />
          </svg>
        </div>

        {/* REकलture */}
        <section className="section about-rk-v2">
          <div className="container">
            <div className="about-rk__grid-v2">
              <span className="section-tag" style={{ color: '#c9a55c' }}>In-House Label</span>
              <h2 className="section-title" style={{ color: '#fff' }}>What is<br /><em className="font-editorial" style={{ color: '#dfc48a' }}>REकलture?</em></h2>
              <p className="about-rk__body">
                REकलture is our in-house upcycling label where discarded fabrics are transformed into exclusive
                wearable art. The word blends the Hindi &ldquo;कल&rdquo; (tomorrow) with culture,
                embodying our belief that tomorrow&apos;s fashion is built from today&apos;s waste.
              </p>
              <div className="rk__pillars-v2">
                {PILLARS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="rk__pillar-card">
                    <div className="rk__pillar-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <strong className="rk__pillar-card__title">{title}</strong>
                    <p className="rk__pillar-card__desc">{desc}</p>
                  </div>
                ))}
              </div>
              <Link href="/rekalture" className="btn-gold">Explore REकलture →</Link>
            </div>
          </div>
        </section>

        {/* Wave Up */}
        <div className="wave-divider wave-divider--up" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 30 Q360 60 720 30 Q1080 0 1440 30 L1440 0 L0 0 Z" fill="#0f1419" />
          </svg>
        </div>

        {/* CTA */}
        <section className="section-sm" style={{ background: '#fff', borderTop: '1px solid #e5e2dc', textAlign: 'center' }}>
          <div className="container container-sm">
            <div style={{
              padding: '48px', background: '#0f1419', color: '#fff',
              borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            }}>
              <p className="font-editorial" style={{ fontSize: '1.4rem', marginBottom: '32px', color: 'rgba(255,255,255,0.8)' }}>
                &ldquo;We are closing the loop on fast fashion, one stitch at a time.&rdquo;
              </p>
              <Link href="/contact" className="btn-gold">Join the Movement</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
