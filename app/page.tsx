import Link from "next/link";

const features = [
  {
    icon: "📷",
    title: "Escaneo inteligente",
    description:
      "Reconoce códigos QR y de barras (EAN, UPC, Code128 y más) con la cámara o desde una foto de tu galería. Incluye linterna para lugares con poca luz.",
  },
  {
    icon: "✨",
    title: "Crea tus propios QR",
    description:
      "Genera códigos de texto, enlaces, teléfonos, ubicaciones, contactos y redes WiFi. Compártelos o guárdalos como imagen al instante.",
  },
  {
    icon: "💳",
    title: "Mi Código QR",
    description:
      "Carga tus datos una sola vez y ten tu tarjeta de presentación digital lista para mostrar y compartir cuando la necesites.",
  },
  {
    icon: "🕘",
    title: "Historial y favoritos",
    description:
      "Todo lo que escaneás y creás queda guardado en tu dispositivo, organizado, buscable y con favoritos para encontrarlo rápido.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--brand)] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
            QR
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Escanea, crea y comparte
            <br />
            códigos QR al instante
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-xl mx-auto leading-relaxed">
            QR Scanner es tu app para leer cualquier código, generar los tuyos y tener
            tu tarjeta digital siempre a mano. Todo funciona en tu propio dispositivo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-700 transition-colors"
            >
              <span>🍎</span> Descargar en App Store
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">Próximamente disponible</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-12">
            Todo lo que necesitás para trabajar con códigos QR
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy highlight */}
      <section className="py-4">
        <div className="mx-auto max-w-4xl px-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="text-4xl">🔒</div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Tus datos, en tu dispositivo</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                QR Scanner no requiere cuenta ni inicio de sesión. Tu historial y tus códigos
                se guardan únicamente en tu teléfono, nunca en un servidor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-16 mt-14">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">¿Listo para empezar?</h2>
          <p className="text-slate-400 mb-8">
            Descargá QR Scanner y empezá a escanear y crear tus códigos hoy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-medium hover:bg-slate-100 transition-colors"
            >
              <span>🍎</span> Descargar en App Store
            </a>
          </div>
        </div>
      </section>

      {/* Legal links */}
      <section className="py-8 bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm text-slate-400">
            Al usar QR Scanner aceptás nuestra{" "}
            <Link href="/privacidad" className="text-slate-600 underline hover:text-slate-900">
              Política de Privacidad
            </Link>{" "}
            y nuestros{" "}
            <Link href="/terminos" className="text-slate-600 underline hover:text-slate-900">
              Términos y Condiciones
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
