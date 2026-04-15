import Link from "next/link";
import { Facebook,MessageCircle } from "lucide-react";

export default function Footer(){
    return(

        <footer className="bg-[#1f2937] text-white pt-12 pb-6 border-t-4 border-[#f97316]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          
          {/* COLUMNA 1: SOBRE NOSOTROS */}
          <div>
            <h3 className="text-[#f97316] text-xl font-bold mb-4">Electromontajes Calima</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Más de 30 años de trayectoria en Santiago de Cali brindando soluciones integrales 
              en ingeniería eléctrica, mecánica y civil bajo normas técnicas vigentes.
            </p>
          </div>

          {/* COLUMNA 2: CONTACTO OFICIAL */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 text-center md:text-left">Contacto</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center justify-center md:justify-start">
                <span className="mr-2">📍</span> Cali - Colombia
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <span className="mr-2">📞</span> (2) 375 0782
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <span className="mr-2">📱</span> 310 489 0557
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <span className="mr-2">✉️</span> electromontajes.calima@hotmail.com
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: REDES SOCIALES Y ACCIÓN */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-white text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex space-x-4 mb-6">
              {/* Facebook */}
              {/* Facebook con Icono Real */}
                <a 
                   href="https://facebook.com/ElectromontajesCalima" 
                   target="_blank" 
                    rel="noopener noreferrer"
                     className="text-white hover:text-[#1877F2] transition-all hover:scale-110"
                    >
                <Facebook size={40} />
                </a>
              {/* WhatsApp Directo */}
              <a
               href="https://wa.me/573104890557" 
               target="_blank" 
               rel="noopener noreferrer"
               className="text-white hover:text-[#25D366] transition-all hover:scale-110"
               >
               <MessageCircle size={40} />
              </a>
            </div>
            <p className="text-xs text-gray-500 italic text-center md:text-left">
              Nuestro compromiso es con la calidad y el cumplimiento
            </p>
          </div>
        </div>

        {/* BARRA INFERIOR DE COPYRIGHT */}
        <div className="border-t border-gray-800 pt-6 mt-8 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} Electromontajes Calima S.A.S. Todos los derechos reservados.</p>
          <p className="mt-2">Diseñado para el ranking #1 en Ingeniería Eléctrica.</p>
        </div>
      </div>
    </footer>
    )
}