import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { Nav } from '@/components/Nav';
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
        <footer className="border-t border-zinc-900 mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
            <span>FAKULTAS CRYPTO • DIREKTORI GARAPAN • DYOR</span>
            <span className="flex items-center gap-3">
              <span>NEXT.JS • PRISMA • POSTGRES</span>
              <Link href="/admin" className="text-zinc-600 hover:text-violet-300">Admin</Link>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
