import { NextResponse, type NextRequest } from "next/server";

/**
 * Consultas públicas de certificados (equipos y personas) contra el backend de OVERSITE.
 *
 * El backend no está expuesto a internet: estos helpers corren en el servidor de Next y lo
 * llaman por la red interna de Docker (`OVERSITE_API_URL`, p. ej. http://backend:3000/api),
 * reenviando la IP del visitante (el backend limita las consultas por IP). El captcha lo
 * verifica cada route handler antes (`verificarCaptcha`). Solo importar desde route handlers.
 */

export function errorJson(mensaje: string, status: number) {
  return NextResponse.json({ message: mensaje }, { status });
}

/** IP del visitante: la primera de X-Forwarded-For. */
export function ipVisitante(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
}

/** Texto corto de búsqueda: sin espacios sobrantes y con un largo razonable. */
export function textoBusqueda(valor: unknown) {
  return typeof valor === "string" ? valor.trim().slice(0, 30) : "";
}

/** Lee el cuerpo JSON de la petición; null si no es un objeto. */
export async function leerCuerpo(req: NextRequest) {
  const cuerpo = await req.json().catch(() => null);
  return cuerpo && typeof cuerpo === "object" && !Array.isArray(cuerpo) ? (cuerpo as Record<string, unknown>) : null;
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function urlBackend() {
  const api = process.env.OVERSITE_API_URL;
  if (!api) console.error("Falta OVERSITE_API_URL: no se puede consultar certificados");
  return api;
}

/**
 * GET de búsqueda al backend. Devuelve los datos, o una respuesta de error en español
 * lista para devolver al navegador.
 */
export async function buscarEnOversite(
  req: NextRequest,
  ruta: string,
  params: URLSearchParams,
): Promise<{ ok: true; data: unknown } | { ok: false; respuesta: NextResponse }> {
  const api = urlBackend();
  if (!api) return { ok: false, respuesta: errorJson("La consulta no está disponible. Inténtalo más tarde.", 503) };

  const ip = ipVisitante(req);
  try {
    const res = await fetch(`${api}${ruta}?${params}`, {
      headers: { Accept: "application/json", ...(ip ? { "X-Forwarded-For": ip } : {}) },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const data = await res.json().catch(() => null);
    if (res.ok) return { ok: true, data };

    if (res.status === 429) {
      return { ok: false, respuesta: errorJson("Demasiadas consultas. Espera un minuto y vuelve a intentarlo.", 429) };
    }
    if (res.status === 404) {
      // La ruta no existe en el backend (versión sin la consulta pública): no mostrar el "Cannot GET ..." de Nest
      console.error(`El backend de OVERSITE no tiene ${ruta} (404): ¿está desplegada la rama de consulta pública?`);
      return { ok: false, respuesta: errorJson("La consulta no está disponible. Inténtalo más tarde.", 503) };
    }
    const m = (data as { message?: unknown } | null)?.message;
    const texto = Array.isArray(m) ? m[0] : m;
    const mensaje = typeof texto === "string" && res.status < 500 ? texto : "No se pudo realizar la consulta.";
    return { ok: false, respuesta: errorJson(mensaje, res.status >= 500 ? 502 : res.status) };
  } catch (e) {
    console.error("No se pudo contactar al backend de OVERSITE:", e);
    return { ok: false, respuesta: errorJson("No se pudo conectar con el servidor. Inténtalo más tarde.", 502) };
  }
}

/**
 * Reenvía al navegador el PDF de un certificado. El id es el UUID del archivo, que solo se
 * obtiene con una búsqueda que pasó el captcha; el backend entrega solo certificados.
 */
export async function reenviarCertificado(req: NextRequest, ruta: string, id: string) {
  if (!UUID.test(id)) return errorJson("El certificado no existe", 404);
  const api = urlBackend();
  if (!api) return errorJson("La descarga no está disponible. Inténtalo más tarde.", 503);

  const ip = ipVisitante(req);
  try {
    const res = await fetch(`${api}${ruta.replace(":id", id)}`, {
      headers: ip ? { "X-Forwarded-For": ip } : {},
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok || !res.body) {
      if (res.status === 404) return errorJson("El certificado no existe", 404);
      if (res.status === 429) return errorJson("Demasiadas descargas. Espera un minuto.", 429);
      return errorJson("No se pudo descargar el certificado.", 502);
    }

    const headers = new Headers({ "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
    for (const h of ["content-type", "content-length", "content-disposition"]) {
      const v = res.headers.get(h);
      if (v) headers.set(h, v);
    }
    return new Response(res.body, { status: 200, headers });
  } catch (e) {
    console.error("No se pudo contactar al backend de OVERSITE:", e);
    return errorJson("No se pudo conectar con el servidor. Inténtalo más tarde.", 502);
  }
}
