import Image from "next/image";
import Hero from "@/components/Hero";
import LogoSlider from '../components/LogoSlider';


export default function Home(){
  return(
   <main>
    {/* La primera impresión del cliente */}
    <Hero></Hero>
    {/* Próximas secciones: Servicios, Clientes, etc. */}
    <section id="servicios" className="py-2 bg-white">
   
   {/* Slider de Logos moviéndose horizontalmente */}
   <LogoSlider />

  
   {/* Aquí irán las tarjetas de servicios (Eléctrico, Mecánico, Civil) */}
   </section>
   </main>

  )
}