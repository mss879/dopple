import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Dopple - AI-Powered Personalization for Shopping Visitors',
    template: '%s | Dopple'
  },
  description: 'Dopple uses advanced GenAI technology to personalize every shopping visitor experience. Transform browsers into buyers with intelligent, real-time personalization that adapts to each customer\'s unique preferences and behavior.',
  keywords: ['GenAI personalization', 'AI shopping assistant', 'personalized shopping experience', 'AI visitor personalization', 'generative AI ecommerce', 'intelligent shopping recommendations', 'AI customer personalization', 'shopping visitor engagement', 'AI-powered retail', 'personalized customer journey'],
  authors: [{ name: 'Dopple Team' }],
  creator: 'Dopple',
  publisher: 'Dopple',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://dopple.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dopple - AI-Powered Personalization for Shopping Visitors',
    description: 'Transform your shopping experience with Dopple\'s GenAI system. Personalize every visitor interaction in real-time with intelligent AI that understands and adapts to customer preferences.',
    url: 'https://dopple.vercel.app',
    siteName: 'Dopple',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dopple - AI-Powered Personalization for Shopping Visitors',
    description: 'Transform your shopping experience with Dopple\'s GenAI system. Personalize every visitor interaction in real-time with intelligent AI.',
    creator: '@dopple',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
