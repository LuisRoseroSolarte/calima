"use client";
import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export default function ContactoPage() {
    // Enlace directo a Google Maps para el botón de "Cómo llegar"
  const googleMapsUrl = "https://www.google.com/maps/dir/?api=1&destination=Calle+63+%23+4an+74+Cali+Valle+del+cauca";
  return (
    <div className="min-h-screen bg-white">
      
      {/* HEADER DE CONTACTO (Igual al de Servicios/Proyectos para consistencia) */}
      <section className="relative pt-32 pb-20  bg-slate-700">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-7xl font-black !text-white mb-6 uppercase tracking-tighter">
            Contáctenos
          </h1>
          <p className="!text-white text-lg md:text-2xl max-w-2xl mx-auto font-black leading-relaxed mb-10">
            Estamos listos para asesorarlo en sus proyectos de <span className="text-[#f97316] font-bold">Ingeniería, Montaje y Automatización</span>.
          </p>
          <div className="flex justify-center items-center space-x-4">
            <div className="h-[2px] w-8 md:w-12 bg-gradient-to-r from-transparent to-[#f97316]"></div>
            <div className="h-2 w-2 rounded-full bg-[#f97316]"></div>
            <div className="h-[2px] w-8 md:w-12 bg-gradient-to-l from-transparent to-[#f97316]"></div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* COLUMNA IZQUIERDA: INFORMACIÓN */}
            <div className="w-full lg:w-1/3">
              <h2 className="text-3xl font-black text-[#1f2937] mb-8 uppercase">Información de <span className="text-[#f97316]">Enlace</span></h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl text-[#f97316]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1f2937] uppercase text-sm">Ubicación</h4>
                    <p className="text-gray-600">Cali, Valle del Cauca, Colombia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1f2937] uppercase text-sm">Teléfonos</h4>
                    <p className="text-gray-600">+57 (310) 4890557</p>
                    <p className="text-gray-600">+57 (602) 3750782</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 p-3 rounded-xl text-gray-800">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1f2937] uppercase text-sm">Correo Electrónico</h4>
                    <p className="text-gray-600 font-medium">electromontajes.calima@hotmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-xl text-green-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1f2937] uppercase text-sm">Horario de Atención</h4>
                    <p className="text-gray-600">Lunes a Viernes: 7:30 AM - 5:30 PM</p>
                    <p className="text-gray-600">Sábados: 8:00 AM - 12:00 PM</p>
                  </div>
                </div>
              </div>

              {/* BOTÓN WHATSAPP RÁPIDO */}
              <a 
                href="https://wa.me/573104890557" 
                className="mt-12 flex items-center justify-center gap-3 bg-green-500 text-white p-5 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-lg hover:-translate-y-1"
              >
                <MessageSquare size={24} />
                CHAT DIRECTO WHATSAPP
              </a>
            </div>

            {/* COLUMNA DERECHA: FORMULARIO */}
            <div className="w-full lg:w-2/3">
              <div className="bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-gray-200 shadow-sm">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase text-gray-500 ml-2">Nombre Completo</label>
                    <input type="text" placeholder="Ej: Luis Morales" className="p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#f97316] transition-all" />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase text-gray-500 ml-2">Correo Corporativo</label>
                    <input type="email" placeholder="ejemplo@empresa.com" className="p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#f97316] transition-all" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase text-gray-500 ml-2">Asunto / Servicio</label>
                    <select className="p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#f97316] transition-all bg-white">
                      <option>Cotización de Proyecto</option>
                      <option>Mantenimiento Industrial</option>
                      <option>Automatización PLC/HMI</option>
                      <option>Obras Civiles</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase text-gray-500 ml-2">Teléfono de Contacto</label>
                    <input type="tel" placeholder="+57" className="p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#f97316] transition-all" />
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-xs font-black uppercase text-gray-500 ml-2">Detalles del Requerimiento</label>
                    <textarea rows={5} placeholder="Describa brevemente su necesidad técnica..." className="p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#f97316] transition-all resize-none"></textarea>
                  </div>

                  <button className="md:col-span-2 bg-[#1f2937] text-white p-5 rounded-2xl font-black text-lg hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl">
                    ENVIAR MENSAJE TÉCNICO
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* SECCIÓN DEL MAPA INTERACTIVO (GOOGLE MAPS REAL) */}
      <section className="h-[450px] w-full relative grayscale-[0.2] contrast-[1.1] hover:grayscale-0 transition-all duration-700">
        <iframe 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          loading="lazy" 
          allowFullScreen 
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación Electromontajes Calima"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.5746765275!2d-76.505416!3d3.479583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e30a7d5adc1f4e1%3A0x4a3ae7564cee3058!2sCl.%2063%20%234an-74%2C%20Cali%2C%20Valle%20del%20Cauca!5e0!3m2!1ses!2sco!4v1710000000000!5m2!1ses!2sco"
        ></iframe>
        
        {/* Etiqueta flotante sobre el mapa */}
        <div className="absolute bottom-10 right-10 bg-[#1f2937] text-white p-6 rounded-3xl shadow-2xl border-l-4 border-[#f97316] hidden md:block max-w-xs">
          <h4 className="font-black text-sm uppercase mb-2 tracking-tighter">Visítenos en Cali</h4>
          <p className="text-xs text-gray-300 leading-relaxed">
            Calle 63 # 4AN - 74<br />
            Barrio Metropolitano del Norte<br />
            <span className="text-[#f97316] font-bold">Valle del Cauca, Colombia</span>
          </p>
          <a href={googleMapsUrl} target="_blank" className="inline-block mt-4 text-[10px] font-black bg-white text-[#1f2937] px-4 py-2 rounded-full hover:bg-[#f97316] hover:text-white transition-colors">
            ABRIR EN GPS
          </a>
        </div>
      </section>

    </div>
  );
}