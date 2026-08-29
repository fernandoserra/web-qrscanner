import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[var(--brand)] text-white flex items-center justify-center text-xs font-bold">
            QR
          </span>
          <span className="font-semibold text-slate-900 text-lg">QR Scanner</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <Link href="/soporte" className="hover:text-slate-900 transition-colors">
            Soporte
          </Link>
          <Link href="/privacidad" className="hover:text-slate-900 transition-colors">
            Privacidad
          </Link>
          <Link href="/terminos" className="hover:text-slate-900 transition-colors">
            Términos
          </Link>
        </nav>
      </div>
    </header>
  );
}
