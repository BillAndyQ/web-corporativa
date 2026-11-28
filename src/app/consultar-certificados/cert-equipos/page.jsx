import { connection } from "next/server";
import EquiposTable from "./equipos-consulta";

export const metadata = {
  title: "Certificaciones de Equipos",
};

export default async function CertEquiposPage() {
  // La clave del sitio de Turnstile se lee al servir la página (no al compilar):
  // cambiarla en el .env solo requiere reiniciar el contenedor.
  await connection();
  return <EquiposTable siteKey={process.env.TURNSTILE_SITE_KEY} />;
}
