"use client"; // 1. Indica que este componente tiene interactividad (botones, estados)

import { useState } from "react"; // Hook para manejar si el menú está abierto o cerrado
import Link from 'next/link';
import Image from 'next/image';
export default function Header() {
  // Estado para controlar el menú móvil
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#1f2937] text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* CONTENEDOR DEL LOGO Y NOMBRE*/}
        <div className="flex items-center gap-3 md:gap-4 group cursor-pointer">
          {/* El Logo JPG con un contenedor blanco para que se vea limpio */}
          <div className="bg-white p-2 rounded-full shadow-md w-12 h-12 md:w-16 md:h-16 flex items-center justify-center overflow-hidden relative border border-gray-100">
           <Image 
            src="/copiaLogo.jpg" 
            alt="Logo Electromontajes Calima"
            fill 
            className="object-contain p-1" // El p-1 interno ayuda a que el logo respire dentro del círculo
            priority 
              />
        </div>
        {/* El texto de la empresa */}
           <div className="flex flex-col">
           <div className="text-lg md:text-3xl font-black leading-none tracking-tighter">
           <span className="text-white">ELECTROMONTAJES</span>
          </div>
      <div className="text-lg md:text-3xl font-black leading-none tracking-tighter">
      <span className="text-[#f97316]">CALIMA</span>
      <span className="text-white text-lg   md:text-2xl ml-4 font-bold  uppercase tracking-widest">S.A.S</span>
    </div>
  </div>

</div>
       
       {/* CONTENEDOR DEL LOGO Y NOMBRE 
        <div className="text-xl md:text-4xl font-bold">
          <span className="text-[#f97316]">E</span>lectromontajes 
          <span className="text-[#f97316]"> Calima</span>
        </div> */}

        {/* BOTÓN HAMBURGUESA (Solo se ve en móviles) */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-[#f97316] focus:outline-none"
          >
            {/* Icono dinámico: X si está abierto, ☰ si está cerrado */}
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

        {/* MENÚ ESCRITORIO (Oculto en móviles, se ve en md:flex) */}
        <div className="hidden md:flex space-x-6 font-medium items-center">
          <Link href="/" className="text-2xl hover:text-[#f97316] transition-colors">Inicio</Link>
          <Link href="/servicios" className="text-2xl hover:text-[#f97316] transition-colors">Servicios</Link>
          <Link href="/proyectos" className="text-2xl hover:text-[#f97316] transition-colors">Proyectos</Link>
          <Link href="/contacto" className="text-xl bg-[#f97316] px-4 py-2 rounded-md hover:bg-orange-600 transition-all text-2xl">
            Contacto
          </Link>
        </div>
      </div>

      {/* MENÚ MÓVIL DESPLEGABLE (Animación simple) */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col items-center space-y-4 pb-4 border-t border-gray-700 pt-4">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-lg hover:text-[#f97316]">Inicio</Link>
          <Link href="/servicios" onClick={() => setIsOpen(false)} className="text-lg hover:text-[#f97316]">Servicios</Link>
          <Link href="proyectos" onClick={() => setIsOpen(false)} className="text-lg hover:text-[#f97316]">Proyectos</Link>
          <Link href="contacto" onClick={() => setIsOpen(false)} className="text-lg text-[#f97316] font-bold">
            Contacto
          </Link>
        </div>
      )}
    </nav>
  );
}