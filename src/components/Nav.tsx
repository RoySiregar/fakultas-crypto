import Link from 'next/link';

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a12]/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500/30 to-indigo-500/10 border border-violet-500/30 flex items-center justify-center font-mono text-[11px] font-bold text-violet-300">
            FC
          </span>
          <span className="font-bold tracking-tight text-white">
            Fakultas <span className="text-violet-400">Crypto</span>
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">
            Garapan
          </Link>
          <Link href="/berita" className="hover:text-white transition-colors">
            Berita
          </Link>
        </nav>
      </div>
    </header>
  );
}
