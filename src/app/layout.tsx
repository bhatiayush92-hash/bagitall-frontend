import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import ThemeProvider from '@/providers/ThemeProvider';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Bag It All — Curated Thrift & Upcycled Wearable Art',
  description: 'Scarcity-driven sustainable fashion. Handpicked 1-of-1 thrift finds and REकलture upcycled wearable art. No restocks, no duplicates.',
  keywords: ['sustainable fashion', 'thrift', 'upcycled', 'wearable art', 'Indian fashion', 'one of one'],
  openGraph: {
    title: 'Bag It All — Curated Thrift & Upcycled Wearable Art',
    description: 'Scarcity-driven sustainable fashion. Every piece is 1-of-1.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Bag It All',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body style={{ fontFamily: 'var(--font-inter), "Inter", sans-serif' }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
