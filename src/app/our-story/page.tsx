import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Our Story | Bag It All',
  description: 'How Bag It All went from thrift curation to building a movement against fast fashion.',
};

export default function OurStoryPage() {
  const chapters = [
    {
      year: '2024',
      title: 'The Obsession Begins',
      body: 'It started with weekend thrift runs. Rifling through second-hand stores, flea markets, and warehouse sales. The idea was simple: fashion doesn\'t need to be new to be beautiful.',
    },
    {
      year: '2024',
      title: 'Bag It All Goes Digital',
      body: 'We launched our Instagram page @bag_it_all._ as a digital gallery. The rule was radical: only 1 unit of each piece, ever. The response was electric — pieces were being claimed within hours of dropping.',
    },
    {
      year: '2025',
      title: 'REकलture Is Born',
      body: 'When bags of discarded fabric arrived at our door, we saw not waste but possibility. REकलture emerged as our in-house label — taking what others threw away and transforming it into wearable art.',
    },
    {
      year: '2026',
      title: 'The Movement Expands',
      body: 'Today, Bag It All isn\'t just a brand. It\'s a manifesto. With two distinct pillars — Thrift and REकलture — we offer the conscious generation an alternative to the relentless cycle of fast fashion.',
    },
  ];

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px', minHeight: '100vh', background: '#faf9f7' }}>
        <header className="gallery-header">
          <div className="container gallery-header__content">
            <span className="gallery-header__eyebrow">Our Journey</span>
            <h1 className="gallery-header__title" style={{ maxWidth: 700, margin: '0 auto 20px' }}>
              From Archive to Atelier
            </h1>
            <p className="gallery-header__subtitle" style={{ maxWidth: 600, margin: '0 auto' }}>
              Every brand has a founding story. Ours started with a bag full of secondhand clothes and a conviction that style doesn&apos;t need a factory.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="container container-sm">
            <div style={{ position: 'relative', paddingLeft: '48px' }}>
              {/* Timeline line */}
              <div style={{
                position: 'absolute', left: '10px', top: '12px', bottom: '12px',
                width: '2px', background: 'linear-gradient(to bottom, #c9a55c, #e5e2dc)',
              }} />

              {chapters.map((ch, i) => (
                <div key={i} style={{ marginBottom: i < chapters.length - 1 ? '56px' : 0, position: 'relative' }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute', left: '-43px', top: '6px',
                    width: '14px', height: '14px', borderRadius: '50%',
                    background: '#c9a55c', border: '3px solid #faf9f7',
                  }} />

                  <span style={{
                    display: 'inline-block', marginBottom: '8px',
                    padding: '4px 12px', borderRadius: '50px',
                    background: 'rgba(201,165,92,0.1)', color: '#a88940',
                    fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em',
                  }}>
                    {ch.year}
                  </span>
                  <h3 className="font-display" style={{ fontSize: '1.4rem', marginBottom: '12px' }}>
                    {ch.title}
                  </h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.8, fontSize: '1rem' }}>
                    {ch.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
