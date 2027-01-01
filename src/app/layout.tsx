import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'PRARTHI EXIM | Global Import-Export, Consolidation & B2B/B2C Trade House',
    template: '%s | PRARTHI EXIM',
  },
  description:
    'PRARTHI EXIM connects verified Indian manufacturers and global buyers across 7 core trade verticals—handling FCL/LCL container consolidation, specialized imports, private labeling, and B2C sample orders under one Bill of Lading.',
  keywords: [
    'Indian exporter',
    'B2B merchant exporter',
    'container consolidation FCL LCL',
    'Basmati rice export',
    'Indian spices oleoresins',
    'APEDA FSSAI exporter',
    'electronics plastic resin import India',
    'PRARTHI EXIM',
  ],
  openGraph: {
    title: 'PRARTHI EXIM | Global Import-Export & Trade Consolidation',
    description:
      'Mix 7 export & import verticals under one Bill of Lading—or order direct retail & buyer evaluation samples.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'PRARTHI EXIM',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRARTHI EXIM | Global Import-Export Trade House',
    description:
      'Multi-category FCL/LCL consolidation, lab-verified Indian exports, industrial imports, and B2C samples.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PRARTHI EXIM',
    description:
      'Single-source Indian B2B merchant exporter, container consolidation hub, specialized industrial importer, and B2C sample partner across 7 verticals.',
    areaServed: ['US', 'AE', 'GB', 'EU', 'CA', 'AU', 'SG', 'IN'],
    knowsAbout: [
      'Agro & Food Commodities',
      'Basmati Rice & Spices Export',
      'Textiles & OEM Apparel',
      'Handicrafts & Brassware',
      'Leather & Footwear',
      'Engineering & Auto Parts',
      'Chemicals & Ayurvedic Extracts',
      'Electronics & Polymer Resins Import',
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
