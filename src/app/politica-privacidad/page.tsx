import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EMPRESA } from "@/lib/empresa";
import { POLITICA_PRIVACIDAD_FECHA } from "@/lib/politica-privacidad";

// CL-01 · Ley 29733 (art. 18) y su Reglamento, DS 016-2024-JUS (art. 6.1).
// Texto sujeto a revisión legal (CL-15). Al inscribir los bancos de datos ante la
// ANPD (CL-14), completar su `codigo` abajo.

export const metadata: Metadata = {
  title: "Política de Privacidad | Overhaul Mining",
  description:
    "Cómo Overhaul Mining E.I.R.L. trata los datos personales de los visitantes de su sitio web.",
};

const empresa = { ...EMPRESA, correoDatos: EMPRESA.correo };

const actualizacion = POLITICA_PRIVACIDAD_FECHA;

type Banco = { nombre: string; codigo: string | null };

const bancos: Record<"reclamaciones" | "certificados", Banco> = {
  reclamaciones: { nombre: "Reclamaciones", codigo: null },
  certificados: { nombre: "Certificados", codigo: null },
};

const textoBanco = (b: Banco) =>
  b.codigo
    ? `Banco de datos "${b.nombre}", inscrito en el Registro Nacional de Protección de Datos Personales con el código ${b.codigo}.`
    : `Banco de datos "${b.nombre}" (en trámite de inscripción ante el Registro Nacional de Protección de Datos Personales).`;

const tratamientos = [
  {
    titulo: "Libro de Reclamaciones",
    datos:
      "Nombres y apellidos, tipo y número de documento, celular, correo, domicilio y referencia; en el caso de menores de edad, nombre y documento del padre, madre o apoderado; datos del producto o servicio y detalle del reclamo o queja.",
    finalidad:
      "Registrar, tramitar y responder tu reclamo o queja, y conservar la constancia que exige el Código de Protección y Defensa del Consumidor. Solo si lo autorizas expresamente, contactarte después para evaluar la calidad de la atención.",
    base:
      "Cumplimiento de una obligación legal (Ley 29571 y Reglamento del Libro de Reclamaciones) y tu consentimiento para la finalidad opcional.",
    conservacion:
      "Como mínimo dos (2) años desde el registro, plazo que exige el Reglamento del Libro de Reclamaciones; luego se eliminan o anonimizan, salvo que deban conservarse por un proceso en curso.",
    banco: bancos.reclamaciones,
  },
  {
    titulo: "Consulta de certificados",
    datos:
      "El número de DNI y el código del certificado que ingresas, y los datos del certificado que se muestran (DNI, nombres y apellidos, código, fecha y el documento del certificado).",
    finalidad:
      "Permitir que el titular y las empresas que lo requieran verifiquen la autenticidad y vigencia de un certificado emitido por Overhaul Mining. No guardamos los datos que escribes para consultar.",
    base:
      "Ejecución de la relación contractual con el participante o su empleador, y el consentimiento otorgado al inscribirse en el curso o evaluación.",
    conservacion:
      "Mientras el certificado esté vigente y durante el plazo que exijan las normas de seguridad y salud ocupacional y las del sistema de gestión de calidad.",
    banco: bancos.certificados,
  },
  {
    titulo: "Contacto por correo o teléfono",
    datos: "Los datos que nos envíes al escribirnos o llamarnos (nombre, correo, teléfono, empresa, consulta).",
    finalidad: "Responder tu consulta o solicitud de cotización.",
    base: "Tu consentimiento, al comunicarte con nosotros.",
    conservacion: "El tiempo necesario para atender la consulta y, si se concreta un servicio, el de la relación comercial.",
    banco: null,
  },
];

const terceros = [
  {
    nombre: "Proveedor de alojamiento (servidor del sitio)",
    para: "Almacena el sitio web y los datos de los formularios por encargo nuestro.",
  },
  {
    nombre: "Cloudflare, Inc. (Estados Unidos) — verificación Turnstile",
    para:
      "En el Libro de Reclamaciones, comprueba que el envío lo hace una persona y no un programa automático. Recibe tu dirección IP y datos técnicos del navegador. Es una transferencia internacional de datos.",
  },
  {
    nombre: "Google LLC (Estados Unidos) — YouTube",
    para:
      "Solo si decides reproducir el video de la página de inicio: el reproductor se carga desde YouTube, que recibe tu dirección IP y puede guardar datos en tu navegador. Antes de hacer clic, no se establece ninguna conexión con YouTube.",
  },
];

const h2 = "mt-10 text-xl font-semibold tracking-tight";

export default function PoliticaPrivacidadPage() {
  return (
    <div className="min-h-full bg-muted/40">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
      >
        Ir al contenido
      </a>

      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-4xl items-center px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Volver al sitio principal
          </Link>
        </div>
      </header>

      <main id="contenido" className="mx-auto max-w-4xl px-4 py-8">
        <article className="rounded-xl border bg-background p-6 leading-7 shadow-sm sm:p-10">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Protección de datos personales
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Política de Privacidad</h1>
          <p className="mt-2 text-sm text-muted-foreground">Última actualización: {actualizacion}</p>

          <p className="mt-6">
            En cumplimiento de la Ley N° 29733, Ley de Protección de Datos Personales, y de su Reglamento
            aprobado por Decreto Supremo N° 016-2024-JUS, te informamos cómo tratamos los datos personales
            que recogemos a través de este sitio web.
          </p>

          <h2 className={h2}>1. Responsable del tratamiento</h2>
          <dl className="mt-4 grid gap-3 rounded-lg border bg-muted/40 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Razón social</dt>
              <dd className="font-medium">{empresa.razonSocial}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">RUC</dt>
              <dd className="font-medium">{empresa.ruc}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Domicilio</dt>
              <dd className="font-medium">{empresa.domicilio}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Contacto sobre datos personales</dt>
              <dd className="font-medium">
                <a href={`mailto:${empresa.correoDatos}`} className="text-primary hover:underline">
                  {empresa.correoDatos}
                </a>{" "}
                · {empresa.telefono}
              </dd>
            </div>
          </dl>

          <h2 className={h2}>2. Qué datos tratamos y para qué</h2>
          <p className="mt-3">
            Solo recogemos los datos necesarios para cada finalidad. No los usamos para publicidad ni los
            vendemos.
          </p>
          <div className="mt-4 space-y-4">
            {tratamientos.map((t) => (
              <section key={t.titulo} className="rounded-lg border p-4 text-sm">
                <h3 className="text-base font-semibold">{t.titulo}</h3>
                <dl className="mt-2 space-y-2">
                  <div>
                    <dt className="font-medium">Datos</dt>
                    <dd className="text-muted-foreground">{t.datos}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Finalidad</dt>
                    <dd className="text-muted-foreground">{t.finalidad}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Base legal</dt>
                    <dd className="text-muted-foreground">{t.base}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Plazo de conservación</dt>
                    <dd className="text-muted-foreground">{t.conservacion}</dd>
                  </div>
                  {t.banco && (
                    <div>
                      <dt className="font-medium">Banco de datos</dt>
                      <dd className="text-muted-foreground">{textoBanco(t.banco)}</dd>
                    </div>
                  )}
                </dl>
              </section>
            ))}
          </div>
          <p className="mt-4">
            Los datos marcados como obligatorios en cada formulario son necesarios para atender tu solicitud; si
            no los proporcionas, no podremos tramitarla.
          </p>

          <h2 className={h2}>3. Con quién compartimos tus datos</h2>
          <p className="mt-3">
            No cedemos tus datos a terceros para sus propios fines. Algunos proveedores los tratan por encargo
            nuestro o al prestar un servicio que tú eliges usar:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {terceros.map((t) => (
              <li key={t.nombre}>
                <strong>{t.nombre}:</strong> {t.para}
              </li>
            ))}
          </ul>
          <p className="mt-3">
            También podremos entregar datos a autoridades (por ejemplo, Indecopi) cuando una norma o un
            requerimiento válido lo exija.
          </p>

          <h2 className={h2}>4. Cookies</h2>
          <p className="mt-3">
            Este sitio no usa cookies de analítica ni de publicidad. Solo utiliza las cookies técnicas
            imprescindibles para su funcionamiento y para la verificación de seguridad del Libro de
            Reclamaciones. El video de YouTube no se carga hasta que haces clic para reproducirlo.
          </p>

          <h2 className={h2}>5. Tus derechos</h2>
          <p className="mt-3">
            Como titular de tus datos puedes ejercer en cualquier momento los derechos de{" "}
            <strong>información, acceso, rectificación, cancelación (supresión), oposición</strong> y{" "}
            <strong>portabilidad</strong>, así como revocar el consentimiento que hayas dado, sin efecto
            retroactivo.
          </p>
          <p className="mt-3">
            Para ello, escribe a{" "}
            <a href={`mailto:${empresa.correoDatos}`} className="text-primary hover:underline">
              {empresa.correoDatos}
            </a>{" "}
            con el asunto &quot;Datos personales&quot;, indicando tu nombre, una copia de tu documento de
            identidad (o el de tu representante, con el documento que acredite la representación), el derecho
            que deseas ejercer y, si corresponde, los documentos que lo sustenten. Responderemos dentro de los
            plazos que establece el Reglamento de la Ley N° 29733.
          </p>
          <p className="mt-3">
            Si consideras que no atendimos tu solicitud, puedes presentar una reclamación ante la Autoridad
            Nacional de Protección de Datos Personales (Ministerio de Justicia y Derechos Humanos) a través de{" "}
            <a
              href="https://www.gob.pe/anpd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              gob.pe/anpd
            </a>
            .
          </p>

          <h2 className={h2}>6. Menores de edad</h2>
          <p className="mt-3">
            Si quien presenta un reclamo es menor de edad, el formulario pide los datos de su padre, madre o
            apoderado, quien otorga el consentimiento en su nombre.
          </p>

          <h2 className={h2}>7. Seguridad</h2>
          <p className="mt-3">
            Aplicamos medidas técnicas y organizativas para proteger tus datos contra pérdida, acceso no
            autorizado o alteración, como el acceso restringido al personal autorizado y la verificación contra
            envíos automáticos, conforme al Reglamento de la Ley N° 29733.
          </p>

          <h2 className={h2}>8. Cambios a esta política</h2>
          <p className="mt-3">
            Podemos actualizar esta política cuando cambien nuestros tratamientos o la normativa. La versión
            vigente es siempre la publicada en esta página, con su fecha de última actualización.
          </p>
        </article>
      </main>

      <footer className="border-t bg-background px-4 py-4 text-center text-sm text-muted-foreground">
        <p>
          {empresa.razonSocial} · RUC {empresa.ruc}
        </p>
        <p>{empresa.domicilio}</p>
      </footer>
    </div>
  );
}
