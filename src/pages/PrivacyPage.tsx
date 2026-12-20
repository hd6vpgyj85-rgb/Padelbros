import CategoryFooter from "../components/category/CategoryFooter";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getWhatsAppUrl } from "../data/store";
import "./LegalPage.css";

function PrivacyPage() {
  useDocumentTitle("Privacidad y cookies | Padelbros");
  const whatsappUrl = getWhatsAppUrl("Hola, tengo una duda sobre el manejo de mis datos en Padelbros.");

  return (
    <div className="legal-page">
      <div className="container">
        <span className="eyebrow legal-page__eyebrow">Padelbros</span>
        <h1 className="legal-page__title">Privacidad y cookies</h1>
        <p className="legal-page__updated">Última actualización: 2 de diciembre de 2026</p>
        <p className="legal-page__intro">
          Esta página explica qué información recopilamos en padelbros.padelbrosmx26.workers.dev,
          cómo la usamos y qué herramientas hacen funcionar el sitio.
        </p>

        <div className="legal-page__sections">
          <section className="legal-page__section">
            <h2 className="legal-page__section-title">1. Qué información recopilamos</h2>
            <p>Recopilamos datos únicamente cuando tú los proporcionas de forma directa:</p>
            <ul>
              <li>Al hacer un pedido: nombre, apellido, teléfono, correo y dirección de envío.</li>
              <li>Al dejar una reseña: nombre, nivel de juego, comentario y, opcionalmente, una foto.</li>
              <li>Al aplicar un cupón: el código que ingresas.</li>
            </ul>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">2. Cómo usamos tu información</h2>
            <p>
              La única información que recabamos es tu número de teléfono, correo y los demás
              datos que tú nos proporcionas para hacer llegar tu pedido (nombre, dirección de
              envío). Usamos esos datos exclusivamente para procesar y entregar tu compra y para
              contactarte por WhatsApp sobre su estado. No les damos ningún otro uso: no los
              usamos para publicidad, no los vendemos ni los compartimos con terceros ajenos a la
              operación del pedido.
            </p>
            <p>
              Si nos dejas una reseña, usamos tu nombre, comentario y foto (si la incluyes)
              únicamente para mostrarla en el sitio una vez aprobada.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">3. Dónde se almacenan tus datos</h2>
            <p>
              Tus datos se guardan en Supabase, un proveedor de bases de datos en la nube con
              acceso restringido: solo el personal autorizado de Padelbros puede consultar
              pedidos y datos de contacto, mediante inicio de sesión protegido.
            </p>
            <p>
              El sitio está alojado en Cloudflare y toda la conexión viaja cifrada mediante
              HTTPS.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">4. Comunicación por WhatsApp</h2>
            <p>
              Al confirmar un pedido, se envía un resumen del mismo (productos, dirección y
              total) a través de WhatsApp para darle seguimiento. Esos mensajes se transmiten a
              través de WhatsApp/Meta y quedan sujetos a la política de privacidad de esa
              plataforma.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">5. Cookies y almacenamiento local</h2>
            <p>
              Padelbros no utiliza cookies de rastreo, publicidad ni analítica de terceros. El
              sitio guarda el contenido de tu carrito de compras únicamente en el almacenamiento
              local de tu navegador (localStorage), en tu propio dispositivo. Esta información no
              se envía a ningún servidor hasta que confirmas un pedido, y se borra si limpias los
              datos del sitio o cambias de dispositivo o navegador.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">6. Con quién compartimos tu información</h2>
            <p>
              No compartimos ni vendemos tus datos a terceros con fines comerciales. Solo
              recurrimos a los proveedores necesarios para operar el sitio (Supabase para
              almacenamiento, Cloudflare para el hosting) y a WhatsApp para comunicarte sobre tu
              pedido.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">7. Tarjeta de fidelidad</h2>
            <p>
              Si participas en nuestro programa de fidelidad, usamos tu nombre y número de
              teléfono para crear y vincular tu tarjeta de fidelidad y llevar el registro de tus
              compras y recompensas. Esta información no se usa para ningún otro fin.
            </p>
            <p>
              Si no estás de acuerdo con esto, puedes pedirnos en cualquier momento que eliminemos
              tu tarjeta de fidelidad escribiéndonos por WhatsApp; la eliminaremos junto con el
              registro de compras asociado a ella.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">8. Tus derechos</h2>
            <p>
              Puedes solicitar acceso, corrección o eliminación de tus datos personales en
              cualquier momento escribiéndonos por WhatsApp.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">9. Cambios a esta política</h2>
            <p>
              Podemos actualizar esta política si cambian las herramientas o procesos del sitio.
              La fecha de la última actualización se indica al inicio de esta página.
            </p>
          </section>

          <section className="legal-page__section">
            <h2 className="legal-page__section-title">10. Contacto</h2>
            <p>
              ¿Dudas sobre el manejo de tus datos?{" "}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Escríbenos por WhatsApp
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <CategoryFooter />
    </div>
  );
}

export default PrivacyPage;
