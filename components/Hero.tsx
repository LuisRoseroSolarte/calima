
"use client";
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden flex items-center justify-center bg-[#1f2937]">
      {/* 1. VIDEO DE FONDO PROFESIONAL */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      >
        <source src="/videos/montajesCalima.mp4" type="video/mp4" />
        Tu navegador no soporta videos.
      </video>

      {/* 2. CAPA DE GRADIENTE Y SOMBRA (OVERLAY) */}
      {/* Esta capa asegura que el texto sea el protagonista y el video el ambiente */}
      <div className="absolute inset-0 z-10 bg-black/50 bg-gradient-to-b from-[#1f2937]/70 via-transparent to-[#1f2937]/90"></div>

      {/* 3. CONTENIDO PRINCIPAL CON JERARQUÍA VISUAL */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <div className="flex flex-col items-center">
          
          {/* BADGE DE CALIDAD PROFESIONAL */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8 shadow-2xl">
            <span className="flex h-2 w-2 rounded-full bg-[#f97316] animate-pulse"></span>
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">
               Estándares de <span className="text-[#f97316]">Alta Calidad</span> Certificados
            </span>
          </div>
            {/* TÍTULO IMPACTANTE: Centrado horizontalmente */}
<h1 className="flex flex-col gap-2 mb-8 text-center items-center">
  
  {/* Línea 1: "Líderes en" - Centrado y con tamaño equilibrado */}
  <div className="text-3xl md:text-5xl lg:text-6xl leading-tight flex justify-center items-center">
    <span className="font-extrabold text-white drop-shadow-md">
      Líderes
    </span> 
    <span className="font-extrabold text-gray-100 ml-3">
      en
    </span>
  </div>

  {/* Línea 2: "INGENIERÍA" - El protagonista (Grande) */}
  <span className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-[#f97316] drop-shadow-[0_0_20px_rgba(249,115,22,0.6)] leading-none block">
    Ingeniería
  </span> 

  {/* Línea 3: "y Montajes Eléctricos" - Igual al tamaño de la línea 1 */}
  <span className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight block">
    y Montajes Eléctricos
  </span>
</h1>

          {/* SUBTÍTULO ESTRATÉGICO (Extraído de tu Misión y Visión) */}
          <p className="text-gray-200 text-lg md:text-2xl max-w-4xl mb-12 font-light leading-relaxed">
            Más de <span className="text-white font-semibold">30 años de experiencia</span> en Santiago de Cali, 
            brindando servicios de diseño y construcción con <span className="text-[#f97316] font-medium text-shadow">absoluta confianza </span> 
            para el sector industrial y residencial.
          </p>

          {/* BOTONES DE ACCIÓN (Call to Action) - Centrados y de igual tamaño */}
<div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full">
  
  <Link 
    href="servicios" 
    className="w-full sm:w-72 bg-[#f97316] text-white py-4 rounded-md font-extrabold text-xl hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:scale-105 active:scale-95 text-center"
  >
    Nuestros Servicios
  </Link>

  <Link 
    href="contacto" 
    className="w-full sm:w-72 group border-2 border-white text-white py-4 rounded-md font-bold text-xl hover:bg-white hover:text-[#1f2937] transition-all flex items-center justify-center"
  >
    Contactar un Experto
    <span className="ml-2 group-hover:translate-x-1 transition-transform text-2xl"></span>
  </Link>

</div>
          {/* MINI-LISTA TÉCNICA (SEO Keywords) */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-400 text-sm tracking-widest uppercase font-bold">
            <div className="border-t border-white/10 pt-4">Subestaciones</div>
            <div className="border-t border-white/10 pt-4">Obras Civiles</div>
            <div className="border-t border-white/10 pt-4">Automatización</div>
            <div className="border-t border-white/10 pt-4">Datos y Voz</div>
          </div>

        </div>
      </div>
    </section>
  );
}