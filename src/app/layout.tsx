import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default:
      'Free Rent Receipt Generator Online - HRA Tax Exemption India 2026',
    template: '%s | RentReceiptGen',
  },
  description:
    'Generate professional rent receipts for HRA tax exemption in India. Free online tool with digital signatures, bulk PDF generation, old vs new regime comparison. 2026 tax rules compliant.',
  keywords: [
    'rent receipt generator',
    'HRA exemption',
    'rent receipt online',
    'free rent receipt',
    'India tax',
    'HRA calculator',
    'old vs new regime',
    'rent receipt PDF',
    'income tax India 2026',
  ],
  openGraph: {
    title: 'Free Rent Receipt Generator - HRA Tax Exemption India 2026',
    description:
      'Generate professional rent receipts for HRA tax exemption. Free, instant PDF download. 2026 tax rules compliant.',
    url: 'https://rentreceiptgen.vercel.app',
    siteName: 'RentReceiptGen',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Rent Receipt Generator - HRA Tax Exemption India',
    description:
      'Generate professional rent receipts for HRA tax exemption. Free, instant PDF download.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        {/* Google AdSense */}
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
