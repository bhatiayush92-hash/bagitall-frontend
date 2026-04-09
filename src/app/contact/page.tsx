import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, MapPin } from 'lucide-react';
import { InstagramIcon as Instagram } from '@/components/icons/InstagramIcon';

export const metadata = {
  title: 'Contact Us | Bag It All',
  description: 'Reach out for collaborations, custom orders, or just to say hello.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px', minHeight: '100vh', background: '#faf9f7' }}>
        <header className="gallery-header">
          <div className="container gallery-header__content">
            <span className="gallery-header__eyebrow">Let&apos;s Talk</span>
            <h1 className="gallery-header__title" style={{ maxWidth: 700, margin: '0 auto 20px' }}>
              Get In Touch
            </h1>
            <p className="gallery-header__subtitle" style={{ maxWidth: 600, margin: '0 auto' }}>
              Got a question about a piece? Want to collaborate or place a custom order? We&apos;d love to hear from you.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="container" style={{ maxWidth: '900px' }}>
            <div className="grid-2">
              {/* Contact Info */}
              <div>
                <span className="section-tag">Reach Us</span>
                <h2 className="section-title" style={{ fontSize: '2rem' }}>We believe in<br /><em className="font-editorial">real conversations.</em></h2>
                <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '32px' }}>
                  We don&apos;t have a call center or a chatbot. Just real people who care about sustainable fashion. DM us on Instagram for the fastest response.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { icon: Instagram, label: '@bag_it_all._', link: 'https://www.instagram.com/bag_it_all._/' },
                    { icon: Mail, label: 'bagitall.store@gmail.com', link: 'mailto:bagitall.store@gmail.com' },
                    { icon: MapPin, label: 'India 🇮🇳', link: null },
                  ].map(({ icon: Icon, label, link }, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '48px', height: '48px', borderRadius: '12px',
                        background: '#f3f1ed', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', flexShrink: 0,
                      }}>
                        <Icon size={20} color="#c9a55c" />
                      </div>
                      {link ? (
                        <a href={link} target="_blank" rel="noopener noreferrer"
                          style={{ color: '#1a1a1a', fontWeight: 500, fontSize: '0.95rem' }}>
                          {label}
                        </a>
                      ) : (
                        <span style={{ color: '#1a1a1a', fontWeight: 500, fontSize: '0.95rem' }}>{label}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div style={{
                padding: '40px', background: '#fff',
                borderRadius: '20px', border: '1px solid #e5e2dc',
              }}>
                <form>
                  <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label className="input-label" htmlFor="contact-name">Your Name</label>
                    <input id="contact-name" type="text" className="input-field" placeholder="Full name" />
                  </div>
                  <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label className="input-label" htmlFor="contact-email">Email</label>
                    <input id="contact-email" type="email" className="input-field" placeholder="you@example.com" />
                  </div>
                  <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label className="input-label" htmlFor="contact-subject">Subject</label>
                    <input id="contact-subject" type="text" className="input-field" placeholder="What's this about?" />
                  </div>
                  <div className="input-group" style={{ marginBottom: '28px' }}>
                    <label className="input-label" htmlFor="contact-message">Message</label>
                    <textarea id="contact-message" className="input-field" rows={5} placeholder="Tell us more..." style={{ resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
