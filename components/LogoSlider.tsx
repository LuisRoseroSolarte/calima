"use client";
import Image from 'next/image';

const clientes = [
  { name: "Bavaria", src: "/logos/bavaria.png" },
  { name: "Coca-Cola", src: "/logos/coca-cola.png" },
  { name: "Tecnoquímicas", src: "/logos/tecnoquimicas.jpg" },
  { name: "Emcali", src: "/logos/emcali.jpg" },
  { name: "Corfecali", src: "/logos/corfecali.jpg" },
  { name: "Baxter", src: "/logos/baxter.png" },
  { name: "Colgate", src: "/logos/colgate.png" },
  { name: "Italcol", src: "/logos/italcol.png" },
  { name: "Propal", src: "/logos/propal.png" }, // Agregado según tu brochure
  { name: "Santa Anita", src: "/logos/santa-anita.png" }, // Agregado según tu brochure
];

export default function LogoSlider() {
  return (
    <div className="w-full bg-gray-50 py-5 overflow-hidden border-y border-gray-100">
      <div className="container mx-auto px-6 mb-10 text-center">
        <h3 className="text-gray-400 uppercase tracking-[0.3em] text-xs md:text-2xl font-bold">
          Empresas que confían en <span className="text-[#f97316]">Electromontajes Calima</span>
        </h3>
      </div>
      
      {/* Contenedor del Slider con máscara de desvanecimiento en los bordes */}
      <div className="relative flex overflow-x-hidden group">
        {/* Efecto de degradado a los lados para que los logos no aparezcan de golpe */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>

        <div className="flex animate-marquee whitespace-nowrap items-center py-4">
          {/* Duplicamos la lista tres veces para asegurar que no haya saltos visuales en pantallas anchas */}
          {[...clientes, ...clientes, ...clientes].map((cliente, index) => (
            <div 
              key={index} 
              className="mx-8 md:mx-12 flex-shrink-0 flex items-center justify-center  hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default"
            >
              <div className="relative w-32 h-16 md:w-44 md:h-20">
                <Image 
                  src={cliente.src} 
                  alt={`Logo de ${cliente.name}`}
                  fill
                  sizes="(max-width: 768px) 128px, 176px"
                  className="object-contain"
                  // Si el logo no existe aún, puedes comentar Image y usar el div de texto:
                  // onError={(e) => { e.currentTarget.style.display = 'none' }} 
                />
                {/* Fallback de texto si decides no usar imágenes aún */}
                {/* <div className="flex items-center justify-center h-full font-bold text-gray-400 text-lg">
                    {cliente.name}
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}