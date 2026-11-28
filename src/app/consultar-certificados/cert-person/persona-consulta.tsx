"use client";

import React, { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Turnstile, type TurnstileHandle } from "@/components/turnstile";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface certPerson {
  dni: string;
  codigo: string;
  nombres: string;
  apellidos: string;
  curso: string;
  fecha: string;
  certificadora: string;
  /** Descarga a través del route handler de la web (el PDF sale de OVERSITE). */
  src: string;
}

/** "AAAA-MM-DD" → "DD/MM/AAAA", sin pasar por Date (evita el desfase de zona horaria). */
function formatoFecha(fecha: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(fecha || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "Sin fecha";
}

export default function PersonaConsulta({ siteKey }: { siteKey?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [dni, setDni] = useState("");
  const [codigo, setCodigo] = useState("");
  const [data, setData] = useState<certPerson | null>(null);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [faltaCaptcha, setFaltaCaptcha] = useState(false);
  // Enlace antiguo (QR) con DNI y código: se busca solo en cuanto el captcha entrega un token
  const [busquedaPendiente, setBusquedaPendiente] = useState(false);
  const captcha = useRef<TurnstileHandle>(null);

  const fetchData = async (dniValue: string, codigoValue: string, token: string) => {
    setLoading(true);
    setMensaje(null);
    setData(null);
    try {
      // El servidor verifica el captcha y recién entonces consulta el certificado
      const res = await fetch("/api/consulta-certificados/personas", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ dni: dniValue, codigo: codigoValue, captcha_token: token }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok) throw new Error(result?.message || `Error HTTP: ${res.status}`);
      const encontrado = result?.data || null;
      setData(encontrado);
      if (!encontrado) setMensaje("No se encontró un certificado con ese DNI y código.");
    } catch (err) {
      console.error("Error al obtener certificados:", err);
      setMensaje(err instanceof Error ? err.message : "No se pudo realizar la consulta.");
    } finally {
      setLoading(false);
      // Cada token sirve para una sola consulta
      captcha.current?.reset();
    }
  };

  // Enlaces antiguos (p. ej. QR) con ?dni=&codigo=: se leen una vez y se borran de la barra de
  // direcciones, para que el DNI no quede en el historial ni en enlaces compartidos (CL-10, Ley 29733).
  useEffect(() => {
    const dniParam = searchParams.get("dni");
    const codigoParam = searchParams.get("codigo");
    if (!dniParam && !codigoParam) return;

    if (dniParam) setDni(dniParam);
    if (codigoParam) setCodigo(codigoParam);
    if (dniParam && codigoParam) setBusquedaPendiente(true);

    router.replace(pathname, { scroll: false });
  }, [searchParams, router, pathname]);

  useEffect(() => {
    if (!busquedaPendiente || !captchaToken || loading) return;
    setBusquedaPendiente(false);
    fetchData(dni.trim(), codigo.trim(), captchaToken);
    // fetchData cambia en cada render; solo importa cuándo llega el token
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busquedaPendiente, captchaToken]);

  // CL-10: la búsqueda ya no escribe el DNI en la URL
  const handleSearch = () => {
    if (!dni.trim() || !codigo.trim()) {
      setMensaje("Ingrese el DNI y el código del certificado.");
      return;
    }
    if (!captchaToken) {
      setFaltaCaptcha(true);
      return;
    }
    fetchData(dni.trim(), codigo.trim(), captchaToken);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="font-bold text-2xl mb-2">Certificaciones de Personal</h2>
      <div className="mb-4">
        <Input placeholder="Ingrese DNI" value={dni} onChange={(e) => setDni(e.target.value)} />
        <Input placeholder="Código" className="mt-2" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
      </div>

      {siteKey ? (
        <div className="mb-4 flex flex-col gap-1">
          <Turnstile
            ref={captcha}
            siteKey={siteKey}
            onToken={(token) => {
              setCaptchaToken(token);
              if (token) setFaltaCaptcha(false);
            }}
          />
          {faltaCaptcha && (
            <p className="text-sm text-red-600" role="alert">
              Completa la verificación de seguridad.
            </p>
          )}
        </div>
      ) : (
        <p className="mb-4 text-sm text-red-600" role="alert">
          La consulta no está disponible en este momento. Inténtalo más tarde.
        </p>
      )}

      <Button onClick={handleSearch} disabled={loading || !siteKey}>
        {loading ? "Buscando..." : "Buscar"}
      </Button>

      {mensaje && (
        <p className="mt-4 text-sm text-gray-700" role="status">
          {mensaje}
        </p>
      )}

      {data && (
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>DNI</TableHead>
              <TableHead>Código</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Curso</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Certificadora</TableHead>
              <TableHead>Certificado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow key={data.codigo}>
              <TableCell>{data.dni}</TableCell>
              <TableCell>{data.codigo}</TableCell>
              <TableCell>
                {data.nombres} {data.apellidos}
              </TableCell>
              <TableCell>{data.curso}</TableCell>
              <TableCell>{formatoFecha(data.fecha)}</TableCell>
              <TableCell>{data.certificadora}</TableCell>
              <TableCell>
                <Button asChild>
                  <a href={data.src} target="_blank" rel="noopener noreferrer">
                    Descargar
                  </a>
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )}
    </div>
  );
}
