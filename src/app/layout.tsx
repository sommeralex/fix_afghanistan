import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Afghanistan & die Nachbarn — Geopolitik-Datenvisualisierung',
  description:
    'Interaktive 4-Quadranten-Analyse: Warum der westliche Marshallplan-Effekt in Afghanistan an den realpolitischen Eigeninteressen der Nachbarstaaten und Großmächte scheiterte.',
  openGraph: {
    title: 'Afghanistan & die Nachbarn: Warum der Marshallplan-Effekt scheiterte',
    description:
      'Interaktive Geopolitik-Matrix zu Taliban-Kooperation, Handelskorridoren und Menschenrechtsdruck (2021–2026).',
    locale: 'de_DE',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`dark ${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0B0E14] text-[#F4F1EA] antialiased selection:bg-[#38BDF8]/30 selection:text-[#F4F1EA]">
        {children}
      </body>
    </html>
  );
}
