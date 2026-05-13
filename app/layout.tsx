import type {Metadata} from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://thecapitalguru.net'),
  title: { default: 'The Capital Guru | #1 F&O Trading Signals India', template: '%s | The Capital Guru' },
  description: 'Institutional-grade NSE/BSE F&O trading signals with 80%+ accuracy. 4,800+ elite members. Real-time Telegram alerts for Nifty, BankNifty options trading.',
  keywords: ['F&O trading signals India', 'NSE trading signals', 'BankNifty signals', 'Nifty options signals', 'intraday trading signals', 'stock market signals India', 'options trading India', 'trading signals Telegram'],
  icons: {
    icon: [
      { url: 'https://i.ibb.co/cKJGv3dz/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://i.ibb.co/5mGSXQn/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://i.ibb.co/KjBbNfWk/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: 'https://i.ibb.co/fbCP2D5/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      { url: 'https://i.ibb.co/7NQ4ZkMP/favicon.jpg', sizes: 'any' },
    ],
    shortcut: 'https://i.ibb.co/7NQ4ZkMP/favicon.jpg',
    apple: 'https://i.ibb.co/kVPdjRy2/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'The Capital Guru',
    title: 'The Capital Guru | Institutional-Grade F&O Trading Signals India',
    description: 'Premium NSE/BSE F&O trading signals with 80%+ accuracy. Trusted by 4,800+ elite members.',
    images: [
      {
        url: 'https://i.ibb.co/bRFTkgrM/OG-IMAGE.png',
        width: 1200,
        height: 630,
        alt: 'The Capital Guru Open Graph Image',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: 'The Capital Guru', description: 'Premium F&O trading signals India', images: ['https://i.ibb.co/bRFTkgrM/OG-IMAGE.png'] },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" toastOptions={{
          style: { background: '#111113', color: '#FFFFFF', border: '1px solid #2A2A35' }
        }} />
      </body>
    </html>
  );
}
