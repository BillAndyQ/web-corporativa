"use client";

import { useRef, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender
} from "@tanstack/react-table";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Turnstile } from "@/components/turnstile";

// "AAAA-MM-DD" → "DD/MM/AAAA". Sin pasar por Date: new Date("2026-11-27") es medianoche UTC
// y en Lima se mostraría el día anterior.
const formatDate = (dateString) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateString || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "Sin fecha";
};

import Link from 'next/link'; // Usamos el Link de Next.js
import { FaArrowLeft } from 'react-icons/fa'; // Ícono de flecha izquierda de react-icons

const BackLink = () => {
  return (
    <Link
      href="/consultar-certificados" // Cambia esto por la ruta deseada, ej. "/consultar-certificados"
      style={{
        textDecoration: 'none',
        color: 'blue',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <FaArrowLeft /> {/* Ícono de flecha */}
      Atrás
    </Link>
  );
};


export default function EquiposTable({ siteKey }) {
  const [ruc, setRuc] = useState("");
  const [placa, setPlaca] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [equipoInfo, setEquipoInfo] = useState(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [faltaCaptcha, setFaltaCaptcha] = useState(false);
  const captcha = useRef(null);

  const fetchData = async () => {
    // Validar que al menos un campo esté lleno
    if (!ruc.trim() && !placa.trim()) {
      alert("Por favor, ingrese al menos un RUC o una Placa.");
      return;
    }
    
    if (!captchaToken) {
      setFaltaCaptcha(true);
      return;
    }

    setLoading(true);
    try {
      // El servidor verifica el captcha y recién entonces consulta los certificados
      const res = await fetch("/api/consulta-certificados/equipos", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ruc, placa, captcha_token: captchaToken }),
      });

      const result = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(result?.message || `Error HTTP: ${res.status}`);
      }

      const filas = Array.isArray(result) ? result : [];
      setData(filas);
      if (filas.length > 0) {
        setEquipoInfo({
          empresa: filas[0].empresa || "Sin nombre de empresa",
          ruc: filas[0].ruc || ruc,
          // Con RUC solo, la búsqueda trae varios equipos: la placa va en cada fila
          placa: placa.trim() ? filas[0].placa : null,
        });
      } else {
        alert("No se encontraron certificados con esos datos.");
      }
    } catch (error) {
      console.error("Error en la consulta:", error);
      alert(error.message);
    } finally {
      setLoading(false);
      // Cada token sirve para una sola consulta
      captcha.current?.reset();
    }
  };

  const clearData = () => {
    setRuc("");
    setPlaca("");
    setData([]);
    setEquipoInfo(null);
    setSearch("");
    setCaptchaToken(null);
    setFaltaCaptcha(false);
  };

  const columns = [
    { accessorKey: "codigo", header: "Código" },
    { accessorKey: "placa", header: "Placa" },
    { accessorKey: "tipo_unidad", header: "Equipo" },
    { accessorKey: "certificadora", header: "Empresa Certificadora" },
    { accessorKey: "inspector", header: "Inspector" },
    {
      accessorKey: "fecha_servicio",
      header: "Fecha",
      cell: ({ row }) => formatDate(row.original.fecha_servicio)
    },
    {
      accessorKey: "src",
      header: "PDFs",
      cell: ({ row }) => {
        const url = row.original.src;
        if (!url) return "Sin PDF";
        // El route handler de la web reenvía el PDF desde OVERSITE
        return (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 inline-flex"
            aria-label={`Descargar certificado ${row.original.codigo}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </a>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { globalFilter: search },
    onGlobalFilterChange: setSearch,
  });

  return (
    <div className="max-w-4xl mx-auto p-6">
      <BackLink/>
      <h2 className="font-bold text-2xl mb-3">Certificaciones de Equipos</h2>
      {!data.length ? (
        <div className="mb-4">
          <div className="flex flex-col gap-4">
            <div className="flex gap-4 flex-col md:flex-row">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">RUC</label>
                <Input
                  type="text"
                  placeholder="Ingrese RUC (opcional)"
                  value={ruc}
                  onChange={(e) => setRuc(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Placa</label>
                <Input
                  type="text"
                  placeholder="Ingrese Placa (opcional)"
                  value={placa}
                  onChange={(e) => setPlaca(e.target.value)}
                />
              </div>
            </div>
            {siteKey ? (
              <div className="flex flex-col gap-1">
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
              <p className="text-sm text-red-600" role="alert">
                La consulta no está disponible en este momento. Inténtalo más tarde.
              </p>
            )}
            <Button onClick={fetchData} disabled={loading || !siteKey}>
              {loading ? "Buscando..." : "Buscar"}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 p-4 border rounded-lg bg-gray-50">
            <div className="flex items-center gap-4">
              <div className="flex gap-3 items-end">
                <h2 className="text-lg font-semibold">{equipoInfo?.empresa}</h2>
                <p className="text-gray-600">RUC: {equipoInfo?.ruc}</p>
                {equipoInfo?.placa && <p className="text-gray-600">Placa: {equipoInfo.placa}</p>}
              </div>
            </div>
            <Button variant="" onClick={clearData} className="mt-4">
              Nueva búsqueda
            </Button>
          </div>

          <Input
            type="text"
            placeholder="Buscar equipo..."
            className="mb-4 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Table className="border">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center">
                    No hay resultados
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex justify-between mt-4">
            <Button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              Anterior
            </Button>
            <span>Página {table.getState().pagination.pageIndex + 1}</span>
            <Button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              Siguiente
            </Button>
          </div>
        </>
      )}
    </div>
  );
}