import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Soporte — QR Scanner",
  description: "Centro de soporte y ayuda de QR Scanner.",
};

const CONTACT_EMAIL = "code.mobile.development@gmail.com";

const faqs = [
  {
    q: "¿Cómo escaneo un código QR o de barras?",
    a: "Abrí la app y apuntá la cámara al código. Lo reconoce automáticamente, sin necesidad de tocar nada. Si el lugar tiene poca luz, podés activar la linterna desde el botón sobre la cámara.",
  },
  {
    q: "¿Puedo escanear un código desde una foto guardada?",
    a: "Sí. Tocá el ícono de galería en la pantalla del escáner y elegí una imagen que contenga un código QR o de barras.",
  },
  {
    q: "¿Cómo creo mi propio código QR?",
    a: "Andá a \"Crear QR\" desde el menú, elegí el tipo de contenido (texto, enlace, teléfono, ubicación, contacto o WiFi) y completá los datos. El código se genera al instante y podés compartirlo o guardarlo como imagen.",
  },
  {
    q: "¿Qué es \"Mi Código QR\"?",
    a: "Es tu tarjeta de presentación digital. Cargás tus datos (nombre, cargo, empresa, teléfono, email) una sola vez y siempre tenés tu QR listo para compartir o agregar a tus contactos.",
  },
  {
    q: "¿Mis datos se guardan en algún servidor?",
    a: "No. QR Scanner no requiere cuenta ni conexión a internet para funcionar. Todo tu historial y tus códigos se guardan únicamente en tu dispositivo.",
  },
  {
    q: "¿Cómo elimino mi historial?",
    a: "Desde la pantalla de Historial podés borrar un código individual deslizándolo hacia la izquierda, o borrar todo el historial con el ícono de la papelera en la parte superior.",
  },
  {
    q: "¿Por qué la app pide permiso de cámara, fotos o contactos?",
    a: "La cámara es necesaria para escanear códigos. El permiso de fotos se usa para escanear una imagen de tu galería y para guardar los códigos que creás. El de contactos se usa solo cuando elegís agregar un contacto escaneado o generado a tu agenda.",
  },
  {
    q: "¿La app es gratuita?",
    a: "Sí, QR Scanner es gratuita y se financia con publicidad no personalizada dentro de la app.",
  },
];

export default function SoportePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Soporte</h1>
      <p className="text-slate-500 mb-12">
        ¿Necesitás ayuda con QR Scanner? Estamos para ayudarte.
      </p>

      {/* Contact card */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 mb-14 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-lg font-semibold mb-1">Contacto directo</h2>
          <p className="text-slate-400 text-sm">
            Respondemos en un plazo de 24–48 horas hábiles.
          </p>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 bg-white text-slate-900 px-5 py-3 rounded-xl font-medium hover:bg-slate-100 transition-colors whitespace-nowrap text-sm"
        >
          ✉️ {CONTACT_EMAIL}
        </a>
      </div>

      {/* FAQ */}
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Preguntas frecuentes</h2>
      <div className="space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900 mb-2">{item.q}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      {/* Legal links */}
      <div className="mt-14 pt-8 border-t border-slate-200 text-center">
        <p className="text-sm text-slate-400">
          También podés revisar nuestra{" "}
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
    </div>
  );
}
