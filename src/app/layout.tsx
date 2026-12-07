import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { siteBase } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteBase()),
  title: {
    default: 'Fakultas Crypto — Direktori Airdrop & Garapan',
    template: '%s · Fakultas Crypto',
  },
  description:
    'Kurasi airdrop, testnet, dan Web3 games lengkap dengan panduan langkah demi langkah, estimasi reward, status biaya, dan jaringan. DYOR.',
  applicationName: 'Fakultas Crypto',
  keywords: ['airdrop', 'crypto', 'testnet', 'web3 games', 'garapan', 'retroactive', 'DYOR'],
  authors: [{ name: 'Fakultas Crypto' }],
  openGraph: {
    title: 'Fakultas Crypto — Direktori Airdrop & Garapan',
    description:
      'Kurasi airdrop, testnet, dan Web3 games lengkap dengan panduan langkah demi langkah.',
    type: 'website',
    siteName: 'Fakultas Crypto',
    url: siteBase(),
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fakultas Crypto — Direktori Airdrop & Garapan',
    description: 'Kurasi airdrop & garapan dengan panduan langkah demi langkah. DYOR.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#0a0a12] text-zinc-100 font-sans antialiased">
        <Nav />
        <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
