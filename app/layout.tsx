import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Dopple - Transform Your Customer Journey',
    template: '%s | Dopple'
  },
  description: 'Revolutionize your customer experience with Dopple. Orchestrate personalized journeys, automate workflows, and drive engagement with our powerful platform.',
  keywords: ['customer journey', 'workflow automation', 'personalization', 'customer engagement', 'marketing automation', 'email campaigns'],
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
    title: 'Dopple - Transform Your Customer Journey',
    description: 'Revolutionize your customer experience with Dopple. Orchestrate personalized journeys, automate workflows, and drive engagement.',
    url: 'https://dopple.vercel.app',
    siteName: 'Dopple',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/image.png',
        width: 1200,
        height: 630,
        alt: 'Dopple - Customer Journey Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dopple - Transform Your Customer Journey',
    description: 'Revolutionize your customer experience with Dopple. Orchestrate personalized journeys, automate workflows, and drive engagement.',
    images: ['/image.png'],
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
