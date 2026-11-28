import { NextResponse, type NextRequest } from "next/server";
import { buscarEnOversite, errorJson, ipVisitante, leerCuerpo, textoBusqueda } from "@/lib/api-certificados";
import { verificarCaptcha } from "@/lib/turnstile-verificar";

/**
 * Consulta del certificado de una persona por DNI y código, protegida con Turnstile.
 * Los datos salen de OVERSITE (solo con certificado cargado); el PDF se descarga por
 * `/api/consulta-certificados/personas/certificado/[id]`.
 */

export const dynamic = "force-dynamic";

type CertificadoBackend = {
  codigo: string;
  dni: string;
  nombres: string;
  apellidos: string;
  curso: string;
  fechaCurso: string;
  certificadora: string;
  certificadoId: string;
};

export async function POST(req: NextRequest) {
  const cuerpo = await leerCuerpo(req);
  if (!cuerpo) return errorJson("Solicitud no válida", 400);

  const dni = textoBusqueda(cuerpo.dni).replace(/\s+/g, "");
  const codigo = textoBusqueda(cuerpo.codigo).replace(/\s+/g, "").toUpperCase();
  if (!dni || !codigo) return errorJson("Ingrese el DNI y el código del certificado.", 400);
  if (!/^\d{8}$/.test(dni)) return errorJson("El DNI debe tener 8 dígitos.", 400);

  const captcha = await verificarCaptcha(cuerpo.captcha_token, ipVisitante(req));
  if (!captcha.ok) return errorJson(captcha.mensaje, captcha.status);

  const r = await buscarEnOversite(req, "/consulta-publica/certificados-personas", new URLSearchParams({ dni, codigo }));
  if (!r.ok) return r.respuesta;

  const c = (r.data as { data?: CertificadoBackend | null } | null)?.data;
  return NextResponse.json({
    data: c
      ? {
          dni: c.dni,
          codigo: c.codigo,
          nombres: c.nombres,
          apellidos: c.apellidos,
          curso: c.curso,
          fecha: c.fechaCurso,
          certificadora: c.certificadora,
          src: `/api/consulta-certificados/personas/certificado/${encodeURIComponent(c.certificadoId)}`,
        }
      : null,
  });
}
