"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

type Props = {
  /** Id del video de YouTube (lo que va después de "watch?v="). */
  videoId: string;
  titulo: string;
  /** Imagen propia (en /public) que se muestra antes de reproducir. */
  portada: string;
};

/**
 * Video de YouTube con "fachada" (CL-09, Ley 29733): hasta que el visitante
 * hace clic solo se muestra una imagen del propio sitio, sin contactar a
 * Google. Al hacer clic se carga el reproductor desde youtube-nocookie.com.
 */
export default function VideoYoutube({ videoId, titulo, portada }: Props) {
  const [activo, setActivo] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-900 shadow-xl ring-1 ring-black/5">
        {activo ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
            title={titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setActivo(true)}
            className="group absolute inset-0 h-full w-full focus:outline-none"
            aria-label={`Reproducir video: ${titulo}`}
          >
            <Image
              src={portada}
              alt=""
              fill
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover transition duration-200 group-hover:brightness-75"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-20 items-center justify-center rounded-full bg-brand-600/90 shadow-lg ring-4 ring-white/30 transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:ring-white">
                <Play className="ml-1 size-9 fill-white text-white" aria-hidden />
              </span>
            </span>
          </button>
        )}
      </div>
      {!activo && (
        <figcaption className="mt-3 text-center text-xs text-gray-500">
          Al reproducir, el video se carga desde YouTube (Google), que puede recibir tu dirección IP y guardar
          datos en tu navegador. Más información en la{" "}
          <Link href="/politica-privacidad" className="underline hover:text-gray-700">
            Política de Privacidad
          </Link>
          .
        </figcaption>
      )}
    </figure>
  );
}
