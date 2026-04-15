"use client";

import { Zap, Settings, HardHat, CheckCircle2, ArrowRight } from 'lucide-react';

const serviciosDetallados = [
  {
    id: "electrico",
    title: "Ingeniería Eléctrica",
    icon: <Zap size={48} className="text-[#f97316]" />,
    // Si tienes una foto específica para eléctrico, pon la ruta aquí
    image: "/montajelectrico.jpg", 
    description: "Diseño, construcción y mantenimiento de sistemas eléctricos de potencia.",
    points: [
      "Montaje de Subestaciones de Alta y Media Tensión.",
      "Construcción de redes de distribución urbana y rural.",
      "Sistemas de iluminación industrial y alumbrado público.",
      "Tableros de control y automatización de procesos.",
      "Estudios de calidad de energía y sistemas de puesta a tierra."
    ]
  },
  {
    id: "mecanico",
    title: "Montaje Mecánico",
    icon: <Settings size={48} className="text-blue-600" />,
    image: "/montajemecanico.jpg",
    description: "Soluciones mecánicas robustas para la industria pesada y manufacturera.",
    points: [
      "Fabricación y montaje de estructuras metálicas.",
      "Soldadura especializada (Argón, Eléctrica, Mig).",
      "Montaje y alineación de maquinaria industrial.",
      "Instalación de tuberías industriales (Piping) en acero e inoxidable.",
      "Mantenimiento de puentes grúa y sistemas de transporte."
    ]
  },
  {
    id: "civil",
    title: "Obras Civiles",
    icon: <HardHat size={48} className="text-gray-800" />,
    image: "/equipoLineria.jpeg",
    description: "Infraestructura civil diseñada para soportar la operación industrial.",
    points: [
      "Cimentaciones para maquinaria pesada.",
      "Construcción de bodegas y naves industriales.",
      "Pisos de alta resistencia y recubrimientos epóxicos.",
      "Mantenimiento locativo y adecuación de oficinas.",
      "Redes de acueducto y alcantarillado industrial."
    ]
  }
];

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* HERO DE LA PÁGINA */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-slate-700">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-6xl font-black mb-8 uppercase tracking-tighter leading-tight md:leading-none">
            <span className="text-white block md:inline">Nuestros</span> 
            <span className="text-[#f97316] mx-0 md:mx-4 block md:inline">Servicios</span> 
            <span className="text-white block md:inline">Especializados</span>
          </h1>

          <p className="text-gray-300 text-base md:text-2xl max-w-4xl mx-auto font-light leading-relaxed mb-10">
            En <span className="text-white font-bold">Electromontajes Calima S.A.S.</span>, integramos ingeniería de vanguardia para ofrecer soluciones de <span className="text-[#f97316] font-semibold">alta calidad</span>.
          </p>

          <div className="flex justify-center items-center space-x-4">
            <div className="h-[2px] w-8 md:w-12 bg-gradient-to-r from-transparent to-[#f97316]"></div>
            <div className="h-2 w-2 rounded-full bg-[#f97316]"></div>
            <div className="h-[2px] w-8 md:w-12 bg-gradient-to-l from-transparent to-[#f97316]"></div>
          </div>
        </div>
      </section>

      {/* LISTADO DE SERVICIOS */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6">
          {serviciosDetallados.map((servicio, index) => (
            <div 
              key={servicio.id} 
              className={`flex flex-col md:flex-row items-center mb-20 md:mb-32 gap-8 md:gap-12 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Imagen del Servicio - CORREGIDA */}
              <div className="w-full md:w-1/2 relative h-[250px] md:h-[400px] rounded-2xl overflow-hidden shadow-xl md:shadow-2xl group bg-gray-100">
                <img 
                  src={servicio.image} 
                  alt={servicio.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Texto del Servicio */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <div className="mb-4 flex justify-center md:justify-start">
                  {servicio.icon}
                </div>
                <h2 className="text-2xl md:text-4xl font-black text-[#1f2937] mb-4 md:mb-6 tracking-tight uppercase">
                  {servicio.title}
                </h2>
                <p className="text-gray-600 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
                  {servicio.description}
                </p>
                <ul className="space-y-3 md:space-y-4 text-left">
                  {servicio.points.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="text-[#f97316] mt-1 mr-3 flex-shrink-0" size={18} />
                      <span className="text-gray-800 font-medium text-sm md:text-base">{point}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="mt-8 md:mt-10 w-full md:w-auto flex items-center justify-center gap-2 bg-[#1f2937] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#f97316] transition-all group">
                  Solicitar cotización técnica
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO RÁPIDO */}
      <section className="bg-[#f97316] py-12 md:py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-black text-white mb-6 md:mb-8">
            ¿Tiene un proyecto en mente?
          </h2>
          <button className="w-full md:w-auto bg-white text-[#f97316] px-8 md:px-12 py-4 rounded-full font-black text-lg md:text-xl hover:scale-105 transition-transform shadow-xl">
            CONTÁCTENOS AHORA
          </button>
        </div>
      </section>
      
    </div>
  );
}