"use client";
export const dynamic = "force-dynamic";

import React, { Suspense, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface certPerson {
  dni: string;
  n_order: string;
  src_certificate: string;
  date: string;
  names: string;
  last_names: string;
}

function CertPersonContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [dni, setDni] = useState("");
  const [codigo, setCodigo] = useState("");
  const [data, setData] = useState<certPerson | null>(null);

  const fetchData = async (dniValue: string, codigoValue: string) => {
    if (!dniValue || !codigoValue) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/search-certificados/persona?dni=${dniValue}&codigo=${codigoValue}`
      );
      const result = await res.json();
      setData(result.data || null);
    } catch (err) {
      console.error("Error al obtener certificados:", err);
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
    if (dniParam && codigoParam) fetchData(dniParam, codigoParam);

    router.replace(pathname, { scroll: false });
  }, [searchParams, router, pathname]);

  // CL-10: la búsqueda ya no escribe el DNI en la URL
  const handleSearch = () => {
    if (!dni || !codigo) return;
    fetchData(dni, codigo);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="font-bold text-2xl mb-2">Certificaciones de Personal</h2>
      <div className="mb-4">
        <Input placeholder="Ingrese DNI" value={dni} onChange={(e) => setDni(e.target.value)} />
        <Input placeholder="Código" className="mt-2" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
      </div>
      <Button onClick={handleSearch}>Buscar</Button>

      {data && (
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>DNI</TableHead>
              <TableHead>Código</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Certificado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow key={data.dni}>
              <TableCell>{data.dni}</TableCell>
              <TableCell>{data.n_order}</TableCell>
              <TableCell>{data.date}</TableCell>
              <TableCell>
                {data.names} {data.last_names}
              </TableCell>
              <TableCell>
                <Button onClick={() => window.open(data.src_certificate, "_blank")}>Descargar</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )}
    </div>
  );
}

export default function PageCertPerson() {
  return (
    <Suspense fallback={<div className="p-4">Cargando...</div>}>
      <CertPersonContent />
    </Suspense>
  );
}
