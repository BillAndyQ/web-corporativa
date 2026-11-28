import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EMPRESA } from "@/lib/empresa";

// CL-16 · Términos y condiciones de uso del sitio. Texto sujeto a revisión legal (CL-15).

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso | Overhaul Mining",
  description: "Condiciones para usar el sitio web de Overhaul Mining E.I.R.L.",
};

const actualizacion = "28 de noviembre de 2026";

const h2 = "mt-10 text-xl font-semibold tracking-tight";
const enlace = "text-primary hover:underline";

export default function TerminosPage() {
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
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Aviso legal</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Términos y Condiciones de Uso</h1>
          <p className="mt-2 text-sm text-muted-foreground">Última actualización: {actualizacion}</p>

          <h2 className={h2}>1. Titular del sitio</h2>
          <p className="mt-3">
            Este sitio web pertenece a <strong>{EMPRESA.razonSocial}</strong>, con RUC {EMPRESA.ruc} y domicilio
            en {EMPRESA.domicilio}. Contacto:{" "}
            <a href={`mailto:${EMPRESA.correo}`} className={enlace}>
              {EMPRESA.correo}
            </a>{" "}
            · {EMPRESA.telefono}.
          </p>

          <h2 className={h2}>2. Aceptación</h2>
          <p className="mt-3">
            Al navegar por este sitio aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos no
            usarlo. Algunos servicios (como el Libro de Reclamaciones o la consulta de certificados) tienen
            además sus propias condiciones, que se indican en cada uno.
          </p>

          <h2 className={h2}>3. Finalidad del sitio</h2>
          <p className="mt-3">
            El sitio informa sobre nuestros servicios de certificación de ensayos no destructivos, certificación
            de operadores y evaluaciones de izaje, capacitación y mantenimiento industrial. La información
            publicada es referencial: no constituye una oferta ni una cotización. Las condiciones de cada servicio
            se acuerdan por escrito con el cliente.
          </p>

          <h2 className={h2}>4. Uso permitido</h2>
          <p className="mt-3">Te comprometes a usar el sitio de forma lícita y, en particular, a no:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Ingresar datos falsos o de terceros sin su autorización en los formularios.</li>
            <li>
              Consultar certificados de otras personas sin un interés legítimo (por ejemplo, verificar la
              certificación de un trabajador o postulante).
            </li>
            <li>
              Intentar acceder sin autorización a sistemas o datos, interferir en el funcionamiento del sitio o
              hacer consultas masivas o automatizadas.
            </li>
          </ul>

          <h2 className={h2}>5. Consulta de certificados</h2>
          <p className="mt-3">
            La consulta permite verificar la autenticidad de un certificado emitido por {EMPRESA.razonSocial}{" "}
            con el número de documento y el código del certificado. El resultado refleja la información
            registrada a la fecha de la consulta. Ante cualquier discrepancia, prevalece el certificado original
            emitido por la empresa; puedes confirmarlo escribiendo a{" "}
            <a href={`mailto:${EMPRESA.correo}`} className={enlace}>
              {EMPRESA.correo}
            </a>
            .
          </p>

          <h2 className={h2}>6. Propiedad intelectual</h2>
          <p className="mt-3">
            Los textos, fotografías, logotipos, marcas y demás contenidos del sitio pertenecen a{" "}
            {EMPRESA.razonSocial} o a sus respectivos titulares, y están protegidos por la normativa de derechos
            de autor y propiedad industrial. No se permite copiarlos, modificarlos ni usarlos con fines
            comerciales sin autorización escrita. Los logotipos de certificaciones y de empresas clientes se
            muestran solo como referencia.
          </p>

          <h2 className={h2}>7. Enlaces y servicios de terceros</h2>
          <p className="mt-3">
            El sitio contiene enlaces a redes sociales y un video alojado en YouTube. Esos servicios tienen sus
            propias condiciones y políticas de privacidad, y no somos responsables de su contenido ni de su
            funcionamiento.
          </p>

          <h2 className={h2}>8. Responsabilidad</h2>
          <p className="mt-3">
            Procuramos que la información del sitio sea correcta y esté actualizada, y que el sitio esté
            disponible, pero pueden existir errores, interrupciones o mantenimientos. En la medida en que lo
            permita la ley, no respondemos por daños derivados del uso de la información publicada con carácter
            referencial ni de interrupciones ajenas a nuestro control. Nada de lo indicado limita los derechos
            que te reconoce el Código de Protección y Defensa del Consumidor.
          </p>

          <h2 className={h2}>9. Datos personales</h2>
          <p className="mt-3">
            El tratamiento de los datos que ingreses en el sitio se rige por nuestra{" "}
            <Link href="/politica-privacidad" className={enlace}>
              Política de Privacidad
            </Link>
            .
          </p>

          <h2 className={h2}>10. Reclamos y quejas</h2>
          <p className="mt-3">
            Si no estás conforme con nuestros servicios o con la atención recibida, puedes registrar un reclamo o
            una queja en nuestro{" "}
            <Link href="/reclamaciones" className={enlace}>
              Libro de Reclamaciones virtual
            </Link>
            . Esto no te impide acudir al Indecopi ni a otras vías de solución de controversias.
          </p>

          <h2 className={h2}>11. Cambios a estos términos</h2>
          <p className="mt-3">
            Podemos actualizar estos términos cuando cambien el sitio o la normativa. La versión vigente es
            siempre la publicada en esta página, con su fecha de última actualización.
          </p>

          <h2 className={h2}>12. Ley aplicable</h2>
          <p className="mt-3">
            Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia se someterá a
            las autoridades y jueces competentes del Perú, sin perjuicio de los derechos que la normativa de
            protección al consumidor te reconoce.
          </p>
        </article>
      </main>

      <footer className="border-t bg-background px-4 py-4 text-center text-sm text-muted-foreground">
        <p>
          {EMPRESA.razonSocial} · RUC {EMPRESA.ruc}
        </p>
        <p>{EMPRESA.domicilio}</p>
      </footer>
    </div>
  );
}
