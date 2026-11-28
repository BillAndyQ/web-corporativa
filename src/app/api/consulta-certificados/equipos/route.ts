import { NextResponse, type NextRequest } from "next/server";
import { buscarEnOversite, errorJson, ipVisitante, leerCuerpo, textoBusqueda } from "@/lib/api-certificados";
import { verificarCaptcha } from "@/lib/turnstile-verificar";

/**
 * Consulta de certificados de equipos por RUC y/o placa, protegida con Turnstile.
 * Los datos salen de OVERSITE (solo equipos con certificado cargado); el PDF se descarga por
 * `/api/consulta-certificados/equipos/certificado/[id]`.
 */

export const dynamic = "force-dynamic";

type CertificadoBackend = {
  codigo: string;
  placa: string;
  tipoUnidad: string;
  tipoServicio: string;
  certificadora: string;
  inspector: string;
  fechaServicio: string;
  empresa: string;
  ruc: string;
  certificadoId: string;
};

export async function POST(req: NextRequest) {
  const cuerpo = await leerCuerpo(req);
  if (!cuerpo) return errorJson("Solicitud no válida", 400);

  const ruc = textoBusqueda(cuerpo.ruc);
  const placa = textoBusqueda(cuerpo.placa);
  if (!ruc && !placa) return errorJson("Por favor, ingrese al menos un RUC o una Placa.", 400);
  if (ruc && !/^\d{11}$/.test(ruc)) return errorJson("El RUC debe tener 11 dígitos.", 400);

  const captcha = await verificarCaptcha(cuerpo.captcha_token, ipVisitante(req));
  if (!captcha.ok) return errorJson(captcha.mensaje, captcha.status);

  const params = new URLSearchParams();
  if (ruc) params.set("ruc", ruc);
  if (placa) params.set("placa", placa);

  const r = await buscarEnOversite(req, "/consulta-publica/certificados-equipos", params);
  if (!r.ok) return r.respuesta;

  // Mismos nombres que usa la tabla de la página
  const filas = (Array.isArray(r.data) ? (r.data as CertificadoBackend[]) : []).map((c) => ({
    codigo: c.codigo,
    placa: c.placa,
    tipo_unidad: c.tipoUnidad,
    tipo_servicio: c.tipoServicio,
    certificadora: c.certificadora,
    inspector: c.inspector,
    fecha_servicio: c.fechaServicio,
    empresa: c.empresa,
    ruc: c.ruc,
    src: `/api/consulta-certificados/equipos/certificado/${encodeURIComponent(c.certificadoId)}`,
  }));
  return NextResponse.json(filas);
}
