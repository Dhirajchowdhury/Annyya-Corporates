import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SITE_CONFIG } from '@/config/site';
import { getNoFlashThemeScript } from '@/lib/theme';
import '@/styles/globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Annya Corporate Pvt. Ltd. | Dankuni Smart City & Real Estate Developments',
    template: '%s | Annya Corporate',
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: 'Annya Corporate Pvt. Ltd. | Dankuni Smart City & Real Estate Developments',
    description: SITE_CONFIG.description,
    type: 'website',
    siteName: SITE_CONFIG.brandName,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Annya Corporate Pvt. Ltd. | Dankuni Smart City & Real Estate Developments',
    description: SITE_CONFIG.description,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F7FA' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1626' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: getNoFlashThemeScript(),
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
