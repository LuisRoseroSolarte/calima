import type { Metadata } from "next";//definir el titulo y la descripcion de la web 
import { Geist, Geist_Mono } from "next/font/google";//importar fuentes oficiales de google 
import "./globals.css";
import Header from "../components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({     // configuracion de fuentes para textos 
  variable:"--font-geist-sans",
  subsets:["latin"],
});

const geistMono = Geist_Mono({ // configuaracion de fuentes para textos 
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

//objeto METADATOS :lo que google lee para ranking de la pagina 
export const metadata: Metadata={
  // El título que sale en la pestaña del navegador y en el buscador
  title:"Electromontajes Calima | Ingeniería y Montajes Eléctricos Profesionales",
  // El resumen que aparece debajo del título en Google
  description:"Expertos en soluciones eléctricas integrales, mantenimiento industrial y montajes de alta calidad.",
  // Palabras clave que ayudan a clasificar el sitio
  keywords:["electromontajes","ingenieria electrica","montajes industriales","servicios electricos","calima" ],
};

// COMPONENTE PRINCIPAL (RootLayout): Es el molde que envuelve a todas las páginas
export default function RootLayout({
children,//representa el contenido de cada pagina individual 
}:Readonly<{children:React.ReactNode;}>){
  return(
    // Definimos el idioma español ('es') para mejorar el SEO local
    
    <html lang="en">
    <body
      // Aplicamos las fuentes y una clase para suavizar las letras (antialiased)
      className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
         {/* header */}
        <Header/>
        
        {/* Aquí es donde Next.js 'inyecta' el contenido de nuestras páginas */}
        {children}

        {/* footer */}
        <Footer></Footer>
    </body>
    </html>
  )
}