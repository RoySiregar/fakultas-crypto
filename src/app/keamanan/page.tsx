import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Panduan Keamanan',
  description:
    'Checklist anti-scam sebelum menghubungkan wallet: verifikasi tautan resmi, jangan bagikan seed phrase, dan gunakan wallet terpisah.',
  alternates: { canonical: '/keamanan' },
};

export default function SecurityPage() {
  return (
    <LegalPage title="Panduan Keamanan" updated="Desember 2026">
      <p>
        Sebelum menghubungkan dompet kripto (wallet) ke situs mana pun, luangkan waktu untuk
        memverifikasi tautan dan memahami risikonya. Checklist singkat berikut membantu mengurangi
        risiko phishing dan pencurian aset.
      </p>

      <h2>Checklist anti-scam</h2>
      <ul>
        <li>Verifikasi tautan resmi melalui website, X, atau Discord resmi proyek.</li>
        <li>Jangan pernah membagikan seed phrase atau private key kepada siapa pun.</li>
        <li>Gunakan wallet terpisah khusus garapan, bukan wallet utama Anda.</li>
        <li>Waspadai klaim palsu, airdrop “kejutan”, dan permintaan signature yang mencurigakan.</li>
        <li>Periksa izin token/approval secara berkala dan cabut izin yang tidak diperlukan.</li>
        <li>Jangan tergiur janji keuntungan pasti atau imbal hasil tinggi.</li>
      </ul>

      <h2>Jika ragu, berhenti</h2>
      <p>
        Tidak ada airdrop yang layak mempertaruhkan seluruh aset Anda. Selalu lakukan riset mandiri
        (DYOR) dan utamakan keamanan wallet. Untuk update dan panduan lain, lihat halaman{' '}
        <Link href="/berita" className="text-violet-300 underline">
          Berita
        </Link>
        .
      </p>
    </LegalPage>
  );
}
