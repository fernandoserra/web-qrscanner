import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <span className="w-6 h-6 rounded-md bg-[var(--brand)] text-white flex items-center justify-center text-[10px] font-bold">
              QR
            </span>
            <span>QR Scanner</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-500">
            <Link href="/privacidad" className="hover:text-slate-900 transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-slate-900 transition-colors">
              Términos y Condiciones
            </Link>
            <Link href="/soporte" className="hover:text-slate-900 transition-colors">
              Soporte
            </Link>
          </nav>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} QR Scanner. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
