/**
 * Verificación de Cloudflare Turnstile hecha por el servidor de Next (solo importar desde
 * route handlers: usa la clave secreta).
 *
 * La usan las consultas públicas que no pasan por el backend de OVERSITE (p. ej. la
 * consulta de certificados, que va a la API antigua). El Libro de Reclamaciones no la usa:
 * allí verifica el backend.
 *
 * Variables:
 * - TURNSTILE_SECRET_KEY: clave secreta del widget (la misma del backend de OVERSITE).
 * - TURNSTILE_HOSTNAMES: dominios donde se puede resolver el captcha, separados por comas.
 *   Vacío = no se comprueba (desarrollo: las claves de prueba responden "example.com").
 */

const URL_VERIFICACION = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type ResultadoCaptcha = { ok: true } | { ok: false; status: number; mensaje: string };

const RECHAZADO: ResultadoCaptcha = {
  ok: false,
  status: 400,
  mensaje: "La verificación de seguridad falló o expiró. Vuelve a intentarlo.",
};

function dominiosPermitidos() {
  return (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);
}

export async function verificarCaptcha(token: unknown, ip?: string): Promise<ResultadoCaptcha> {
  if (typeof token !== "string" || !token || token.length > 2048) {
    return { ok: false, status: 400, mensaje: "Completa la verificación de seguridad." };
  }

  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto) {
    // Sin clave no se atiende la consulta: mejor un error visible que un formulario abierto a bots
    console.error("Falta TURNSTILE_SECRET_KEY: no se pueden verificar los captcha");
    return { ok: false, status: 503, mensaje: "La consulta no está disponible. Inténtalo más tarde." };
  }

  const cuerpo = new URLSearchParams({ secret: secreto, response: token });
  if (ip) cuerpo.set("remoteip", ip);

  let resultado: { success?: boolean; hostname?: string; "error-codes"?: string[] };
  try {
    const res = await fetch(URL_VERIFICACION, {
      method: "POST",
      body: cuerpo,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    resultado = await res.json();
  } catch (e) {
    console.error("No se pudo contactar a Turnstile:", e);
    return { ok: false, status: 503, mensaje: "No se pudo verificar el captcha. Inténtalo nuevamente." };
  }

  if (!resultado.success) {
    console.warn(`Captcha rechazado: ${(resultado["error-codes"] ?? []).join(", ")}`);
    return RECHAZADO;
  }

  // El token debe haberse resuelto en nuestro sitio, no en otra página que use la misma clave
  const permitidos = dominiosPermitidos();
  const dominio = resultado.hostname?.toLowerCase();
  if (permitidos.length && (!dominio || !permitidos.includes(dominio))) {
    console.warn(`Captcha resuelto en un dominio no permitido: ${dominio ?? "(sin dominio)"}`);
    return RECHAZADO;
  }

  return { ok: true };
}
