import { Barlow_Condensed, Barlow } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import CartDrawer from '@/components/layout/CartDrawer';
import SmoothScroll from '@/components/effects/SmoothScroll';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'PREZZIES — Premium Sportswear | Egypt',
  description:
    'Authentic sport shoes, backpacks, crocs, running pants and t-shirts. Available across Egypt with 3 branches in Cairo. Shop the best brands at fair prices.',
  keywords: [
    'Prezzies',
    'sport shoes Egypt',
    'sneakers Cairo',
    'sportswear Egypt',
    'running shoes',
    'backpacks',
  ],
  openGraph: {
    title: 'PREZZIES — Premium Sportswear',
    description: `Authentic sportswear from the world's top brands. Available across Egypt.`,
    type: 'website',
    locale: 'en_EG',
    siteName: 'Prezzies',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1A8FE3',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${barlow.variable}`}>
      <body>
        <Providers>
          <SmoothScroll />
          <Header />
          <main id="main-content" style={{ paddingTop: 'var(--header-height)' }}>
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
