import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones — QR Scanner",
  description: "Términos y condiciones de uso de la aplicación QR Scanner.",
};

const LAST_UPDATED = "29 de agosto de 2026";
const CONTACT_EMAIL = "code.mobile.development@gmail.com";
const APP_NAME = "QR Scanner";

export default function TerminosPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Términos y Condiciones</h1>
      <p className="text-slate-400 text-sm mb-10">Última actualización: {LAST_UPDATED}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
        <section>
          <p>
            Al descargar, instalar o usar {APP_NAME}, aceptás estos Términos y Condiciones. Si
            no estás de acuerdo con alguno de estos términos, no uses la aplicación.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">1. Uso de la aplicación</h2>
          <p>
            {APP_NAME} es una aplicación de uso personal para escanear y crear códigos QR y de
            barras. Al usar la app, te comprometés a:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Usar la aplicación únicamente con fines legales y personales.</li>
            <li>No usar la app para generar o distribuir códigos con contenido ilegal, engañoso o dañino.</li>
            <li>No intentar realizar ingeniería inversa, descompilar o modificar la aplicación.</li>
            <li>No usar la app para actividades que violen leyes aplicables.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">2. Sin registro ni cuenta</h2>
          <p>
            {APP_NAME} no requiere que crees una cuenta ni que inicies sesión. Todo el
            contenido que generás (historial, códigos creados, tu perfil de &quot;Mi Código
            QR&quot;) se guarda únicamente en tu dispositivo y es tu responsabilidad
            resguardarlo; si desinstalás la app o cambiás de dispositivo sin respaldo, esa
            información se pierde.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">3. Contenido que generás</h2>
          <p>
            El contenido que ingresás en {APP_NAME} (textos, enlaces, datos de contacto, redes
            WiFi, etc.) es tuyo y queda almacenado localmente en tu dispositivo. No accedemos a
            él ni lo alojamos en nuestros servidores.
          </p>
          <p className="mt-3">
            Sos responsable de que el contenido de los códigos que crees o compartas cumpla con
            las leyes aplicables y no infrinja derechos de terceros.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">4. Publicidad</h2>
          <p>
            {APP_NAME} es gratuita y se financia mediante anuncios publicitarios no
            personalizados, servidos a través de Google AdMob. El uso de la app implica la
            visualización de estos anuncios, sujetos también a las políticas de Google.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">5. Disponibilidad del servicio</h2>
          <p>
            Las funciones principales de {APP_NAME} (escanear y crear códigos, ver tu
            historial) funcionan sin conexión a internet. Algunas funciones, como la
            visualización de anuncios, requieren conexión. No garantizamos disponibilidad
            ininterrumpida de estas funciones dependientes de servicios externos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">6. Propiedad intelectual</h2>
          <p>
            {APP_NAME}, incluyendo su diseño, código, logotipos y contenido propio, es
            propiedad de sus desarrolladores. Estos términos no te otorgan ningún derecho sobre
            la propiedad intelectual de la aplicación, salvo el uso personal descrito en estos
            términos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">7. Limitación de responsabilidad</h2>
          <p>En la medida permitida por la ley, no somos responsables por:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Pérdida de datos guardados localmente, incluida la desinstalación de la app o fallas del dispositivo.</li>
            <li>El contenido de los códigos QR de terceros que escanees con la app.</li>
            <li>Daños indirectos, incidentales o consecuentes derivados del uso de la app.</li>
          </ul>
          <p className="mt-3">
            La aplicación se proporciona &quot;tal cual&quot;, sin garantías de ningún tipo.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">8. Modificaciones</h2>
          <p>
            Podemos modificar estos Términos y Condiciones en cualquier momento. Los cambios
            significativos se reflejarán en esta misma página con una nueva fecha de
            &quot;Última actualización&quot;. El uso continuado de {APP_NAME} tras las
            modificaciones implica tu aceptación de los nuevos términos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">9. Ley aplicable</h2>
          <p>
            Estos términos se rigen por las leyes de la República Argentina. Cualquier disputa
            será sometida a la jurisdicción de los tribunales competentes de la Ciudad Autónoma
            de Buenos Aires.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">10. Contacto</h2>
          <p>Para consultas sobre estos Términos y Condiciones, contactanos en:</p>
          <p className="mt-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-slate-800 underline font-medium">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
