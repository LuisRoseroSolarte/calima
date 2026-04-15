"use client";
import React from 'react';
import { CheckCircle, ArrowUpRight, Factory, Cpu, HardHat, Cog } from 'lucide-react';

const proyectosExitosos = [
  {
    id: 1,
    category: "Montaje Mecánico",
    title: "Ampliación Planta de Molienda",
    client: "Prominerales S.A.S",
    description: "Montaje integral de estructuras metálicas pesadas y alineación láser de molinos de bolas.",
    icon: <Cog className="text-blue-500" size={24} />,
    image: "/images/plantaMolienda.jpg", // Asegúrate de tener estas fotos o usa /copiaLogo.jpg para probar
    tags: ["Soldadura Especializada", "Izaje Crítico"]
  },
  {
    id: 2,
    category: "Automatización",
    title: "Modernización de Sistema HMI/PLC",
    client: "Tecnoquimicas",
    description: "Migración de sistemas obsoletos a tecnología Xinje y Weintek con monitoreo en tiempo real.",
    icon: <Cpu className="text-[#f97316]" size={24} />,
    image: "/images/automatizaciones.jpg",
    tags: ["Industria 4.0", "Programación PLC"]
  },
  {
    id: 3,
    category: "Obras Civiles",
    title: "Cimentación para Prensa Hidráulica",
    client: "Carvajal Pulpa y Papel",
    description: "Construcción de fosa de alta resistencia con absorción de vibraciones y acabado epóxico.",
    icon: <HardHat className="text-gray-700" size={24} />,
    image: "/images/cimentaciones.jpg",
    tags: ["Concreto Reforzado", "Pisos Industriales"]
  },
  {
    id: 4,
    category: "Montajes Industriales",
    title: "Instalación de Subestación 115kV",
    client: "Baxter",
    description: "Montaje de transformadores de potencia y tendido de redes de media tensión.",
    icon: <Factory className="text-orange-600" size={24} />,
    image: "/images/subestacionEle.jpg",
    tags: ["Alta Tensión", "Ingeniería Eléctrica"]
  }
];

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      
     {/* Header Impactante: Fondo corregido y opacidad para el patrón */}
<section className="relative pt-32 pb-20  bg-slate-700">
  
  {/* Patrón de fibra de carbono con opacidad ajustada */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
  </div>
  
  <div className="container mx-auto px-6 relative z-10 text-center">
    
    {/* TÍTULO CORREGIDO: Usamos text-white para el texto base */}
    <h1 className="text-4xl md:text-7xl font-black !text-white mb-6 uppercase tracking-tighter">
      Casos de <span className="text-[#f97316]">Éxito</span>
    </h1>
    
    {/* Subtítulo: Usamos text-gray-300 para que sea legible pero no tan brillante como el blanco */}
    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-10">
      Explora nuestra trayectoria a través de proyectos que definen los estándares de 
      <span className="text-white font-bold"> Calidad y Precisión</span> en la ingeniería colombiana.
    </p>

    {/* Separador visual (igual al de Servicios) */}
    <div className="flex justify-center items-center space-x-4">
      <div className="h-[2px] w-8 md:w-12 bg-gradient-to-r from-transparent to-[#f97316]"></div>
      <div className="h-2 w-2 rounded-full bg-[#f97316]"></div>
      <div className="h-[2px] w-8 md:w-12 bg-gradient-to-l from-transparent to-[#f97316]"></div>
    </div>

  </div>
</section>

      {/* Grid de Proyectos */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {proyectosExitosos.map((proyecto) => (
              <div 
                key={proyecto.id} 
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="flex flex-col md:flex-row h-full">
                  
                  {/* Contenedor Imagen */}
                  <div className="w-full md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                    <img 
                      src={proyecto.image} 
                      alt={proyecto.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => (e.currentTarget.src = "/copiaLogo.jpg")}
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg">
                      {proyecto.icon}
                    </div>
                  </div>

                  {/* Contenido Texto */}
                  <div className="w-full md:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                      <span className="text-[#f97316] font-bold text-xs uppercase tracking-widest mb-2 block">
                        {proyecto.category}
                      </span>
                      <h3 className="text-2xl font-black text-[#1f2937] mb-3 leading-tight">
                        {proyecto.title}
                      </h3>
                      <p className="text-gray-500 text-sm font-semibold mb-4 italic">
                        Cliente: {proyecto.client}
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        {proyecto.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {proyecto.tags.map((tag, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center text-[#1f2937] font-bold text-sm group/link cursor-pointer">
                        VER DETALLES TÉCNICOS 
                        <ArrowUpRight size={18} className="ml-2 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre de confianza */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="bg-[#1f2937] rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black !text-white mb-4 uppercase">
                ¿Listo para el <span className="text-[#f97316]">Siguiente nivel?</span>
              </h2>
              <p className="text-gray-400 max-w-md">
                Llevemos su infraestructura industrial a los estándares más altos del mercado.
              </p>
            </div>
            <button className="bg-[#f97316] text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-xl hover:-translate-y-1">
              INICIAR COTIZACIÓN
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}