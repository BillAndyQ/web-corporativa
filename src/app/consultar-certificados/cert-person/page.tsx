import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import PersonaConsulta from "./persona-consulta";

export const metadata: Metadata = {
  title: "Certificaciones de Personal",
};

async function Contenido() {
  // La clave del sitio de Turnstile se lee al servir la página (no al compilar):
  // cambiarla en el .env solo requiere reiniciar el contenedor.
  await connection();
  return <PersonaConsulta siteKey={process.env.TURNSTILE_SITE_KEY} />;
}

export default function PageCertPerson() {
  return (
    <Suspense fallback={<div className="p-4">Cargando...</div>}>
      <Contenido />
    </Suspense>
  );
}
