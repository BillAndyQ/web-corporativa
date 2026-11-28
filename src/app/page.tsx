import React from 'react'
import Carrusel from './components/Carrusel'
import Secciones from "@/app/components/Secciones"
import LogoCarousel from './components/empresas-carrusel'
import VideoYoutube from './components/VideoYoutube'

function Page() {
  return (
    <div>
      <Carrusel />
      <Secciones />
      <LogoCarousel />
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <VideoYoutube
            videoId="2BrzqUQAQTQ"
            titulo="Video institucional de Overhaul Mining"
            portada="/trabajando.jpg"
          />
        </div>
      </section>
    </div>
  )
}

export default Page
