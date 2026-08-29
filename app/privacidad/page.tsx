import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad — QR Scanner",
  description: "Política de privacidad de la aplicación QR Scanner.",
};

const LAST_UPDATED = "29 de agosto de 2026";
const CONTACT_EMAIL = "code.mobile.development@gmail.com";
const APP_NAME = "QR Scanner";

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Política de Privacidad</h1>
      <p className="text-slate-400 text-sm mb-10">Última actualización: {LAST_UPDATED}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
        <section>
          <p>
            {APP_NAME} no requiere que crees una cuenta ni que inicies sesión. La app está
            pensada para funcionar por completo en tu dispositivo, sin enviar tu información
            a ningún servidor propio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">1. Información que recopilamos</h2>
          <p>{APP_NAME} guarda la siguiente información únicamente en tu dispositivo:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Historial de escaneos y códigos creados:</strong> el tipo de código, su
              descripción, la fecha y el contenido completo de cada código QR o de barras que
              escaneás o generás, además de los códigos que marcás como favoritos.
            </li>
            <li>
              <strong>Perfil de &quot;Mi Código QR&quot;:</strong> si lo cargás, tu nombre, cargo,
              empresa, teléfono, email, sitio web, dirección y notas para generar tu tarjeta
              digital.
            </li>
            <li>
              <strong>Preferencias de la app:</strong> tema (claro, oscuro o del sistema),
              vibración al escanear y apertura automática de enlaces.
            </li>
          </ul>
          <p className="mt-3">
            Ninguno de estos datos sale de tu dispositivo ni se envía a nuestros servidores,
            porque {APP_NAME} no tiene un backend propio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">2. Permisos que solicita la app</h2>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Cámara:</strong> para escanear códigos QR y de barras. La app procesa la
              imagen en el momento para leer el código; no graba ni almacena video o fotos de
              la cámara.
            </li>
            <li>
              <strong>Fotos / galería:</strong> para poder escanear un código a partir de una
              imagen guardada en tu dispositivo, y para guardar los códigos QR que creás como
              imagen en tu galería.
            </li>
            <li>
              <strong>Contactos:</strong> solo se usa cuando elegís explícitamente la acción
              &quot;Agregar contacto&quot; sobre un código escaneado o tu propio &quot;Mi Código
              QR&quot;. La app no lee ni accede a tu agenda en ningún otro momento.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">3. Publicidad</h2>
          <p>
            {APP_NAME} muestra anuncios mediante Google AdMob para poder ofrecerse de forma
            gratuita. Los anuncios están configurados como <strong>no personalizados</strong>,
            por lo que no se utiliza tu identificador de publicidad para mostrarte anuncios
            adaptados a tu actividad. Aun así, el SDK de Google puede procesar cierta
            información técnica (como tu dirección IP o el modelo de tu dispositivo) para
            entregar y medir los anuncios, según se describe en la{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-800 underline"
            >
              Política de Privacidad de Google
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">4. Almacenamiento y seguridad</h2>
          <p>
            Todo tu historial, tu perfil de &quot;Mi Código QR&quot; y tus preferencias se
            guardan en una base de datos local dentro de tu propio dispositivo. No usamos
            ningún servicio de sincronización en la nube ni almacenamos copias en servidores
            externos.
          </p>
          <p className="mt-3">
            Si desinstalás la app, toda esta información se elimina de forma permanente junto
            con la aplicación.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">5. Compartir datos con terceros</h2>
          <p>
            <strong>No vendemos ni compartimos tu información personal con terceros.</strong>{" "}
            El único tercero involucrado es Google AdMob, para mostrar publicidad no
            personalizada dentro de la app.
          </p>
          <p className="mt-3">
            Cuando usás la opción &quot;Compartir&quot; sobre un código, la app abre el panel
            nativo para compartir de tu sistema operativo. Vos elegís a qué app o contacto
            enviarlo; nosotros no participamos ni tenemos acceso a esa información.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">6. Control sobre tus datos</h2>
          <p>Como todo se guarda en tu dispositivo, tenés control directo desde la app:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Podés borrar un código de tu historial individualmente o vaciarlo por completo.</li>
            <li>Podés editar o reemplazar tu perfil de &quot;Mi Código QR&quot; cuando quieras.</li>
            <li>Podés cambiar tus preferencias en cualquier momento desde Configuración.</li>
            <li>Desinstalar la app elimina todos tus datos locales de forma definitiva.</li>
          </ul>
          <p className="mt-3">
            Si tenés dudas sobre cómo manejamos tu información, escribinos a{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-slate-800 underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">7. Menores de edad</h2>
          <p>
            {APP_NAME} no está dirigida a menores de 13 años y no recopila intencionalmente
            información de menores de esa edad. Como la app no requiere cuenta, no recopila
            ningún dato personal identificable de ningún usuario.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">8. Cambios a esta política</h2>
          <p>
            Podemos actualizar esta política ocasionalmente. Si hay cambios significativos, se
            reflejarán en esta misma página con una nueva fecha de &quot;Última
            actualización&quot;. El uso continuado de {APP_NAME} tras los cambios implica tu
            aceptación de la nueva política.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-3">9. Contacto</h2>
          <p>Si tenés preguntas sobre esta Política de Privacidad, podés contactarnos en:</p>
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
