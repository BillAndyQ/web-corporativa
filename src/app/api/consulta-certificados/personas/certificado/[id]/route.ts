import type { NextRequest } from "next/server";
import { reenviarCertificado } from "@/lib/api-certificados";

/** Descarga del certificado de una persona encontrado en la consulta pública. */

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return reenviarCertificado(req, "/consulta-publica/certificados-personas/:id/archivo", id);
}
