import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  CreditCard,
} from 'lucide-react';
import { PeekTeddySvg } from './KawaiiAccents';

const FAQS = [
  {
    q: '¿Cuánto demora el envío a Lima y provincias?',
    a: 'En Lima Metropolitana y Callao entregamos en 24 horas hábiles. A provincias (Arequipa, Trujillo, Cusco, Huancayo y más) llega en 24 a 48 horas vía Olva / Shalom.',
  },
  {
    q: '¿Cómo desbloqueo el envío express gratis?',
    a: 'Todos los pedidos desde S/ 120.00 tienen envío express gratuito automáticamente en tu bolsa.',
  },
  {
    q: '¿Qué métodos de pago aceptan?',
    a: 'Aceptamos Yape, Plin, tarjetas de débito/crédito (Visa y Mastercard) y pago contraentrega en distritos seleccionados de Lima.',
  },
];

const ContactoPage = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Consulta de pedido');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen text-[#1E2235] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Cabecera */}
        <Motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block rounded-full bg-[#FF5A26] text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 mb-3 shadow-sm">
            SOPORTE Y ATENCIÓN AL CLIENTE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E2235] uppercase tracking-tight mb-3">
            CONTÁCTANOS
          </h1>
          <p className="text-sm sm:text-base font-medium text-[#475569]">
            ¿Buscas un snack especial, quieres rastrear tu envío o consultar por drops K-Pop? Nuestro
            equipo en Lima responde rápido.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Columna izquierda: Canales directos & FAQ */}
          <div className="lg:col-span-5 space-y-5">
            <div className="kawaii-card-surface p-6 space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E2235]">
                Canales Directos
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1EE] border border-[#FFD2C4] flex items-center justify-center shrink-0 text-[#FF5A26]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">Correo oficial</p>
                  <p className="text-sm font-extrabold text-[#1E2235]">HOLA@KAWAII.SHOP</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FE] border border-[#C7D2FE] flex items-center justify-center shrink-0 text-[#4F46E5]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">Almacén & Despachos</p>
                  <p className="text-sm font-extrabold text-[#1E2235]">Lima, Perú · Envíos Nacionales</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center shrink-0 text-[#059669]">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">Horario de atención</p>
                  <p className="text-sm font-extrabold text-[#1E2235]">Lunes a Sábado · 9:00 AM – 8:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center shrink-0 text-[#D97706]">
                  <CreditCard size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">Pagos verificados</p>
                  <p className="text-sm font-extrabold text-[#1E2235]">Yape · Plin · Visa / Mastercard · Contraentrega</p>
                </div>
              </div>
            </div>

            <div className="kawaii-card-surface p-6 space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E2235]">
                Preguntas Frecuentes
              </h2>
              <div className="space-y-3">
                {FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#F8FAFF] border border-[#E2E8F8] p-3.5"
                  >
                    <p className="text-xs font-extrabold text-[#1E2235] mb-1">{item.q}</p>
                    <p className="text-xs font-medium text-[#64748B] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario de contacto */}
          <div className="lg:col-span-7 relative">
            <div className="hidden sm:block absolute -bottom-5 -right-5 z-20 pointer-events-none">
              <PeekTeddySvg />
            </div>

            <div className="kawaii-card-surface p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 size={52} className="mx-auto text-emerald-500" />
                  <h2 className="text-2xl font-extrabold text-[#1E2235] uppercase">
                    ¡Mensaje enviado!
                  </h2>
                  <p className="text-sm font-medium text-[#64748B] max-w-md mx-auto">
                    Recibimos tu consulta correctamente. Te responderemos al correo dentro de las
                    próximas horas hábiles.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full bg-[#EEF2FE] border border-[#B8C4F0] text-[#1E2235] font-extrabold text-xs uppercase px-5 py-2.5 cursor-pointer"
                    >
                      Enviar otro mensaje
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('tienda')}
                      className="rounded-full bg-[#FF5A26] text-white font-extrabold text-xs uppercase px-5 py-2.5 cursor-pointer"
                    >
                      Ir al catálogo
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#1E2235] uppercase">
                      Envíanos un mensaje
                    </h2>
                    <p className="text-xs font-medium text-[#64748B] mt-0.5">
                      Completa tus datos y te respondemos directo por correo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-[#475569] mb-1.5">
                        Tu nombre
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Camila Torres"
                        className="w-full rounded-xl bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] px-3.5 py-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-[#475569] mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="camila@correo.com"
                        className="w-full rounded-xl bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] px-3.5 py-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[#475569] mb-1.5">
                      Motivo
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] px-3.5 py-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8]"
                    >
                      <option>Consulta de pedido</option>
                      <option>Solicitud de producto / snack especial</option>
                      <option>Envíos a provincia</option>
                      <option>Pedidos mayoristas o eventos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[#475569] mb-1.5">
                      Mensaje
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos en qué podemos ayudarte..."
                      className="w-full rounded-xl bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] px-3.5 py-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-full bg-[#FF5A26] hover:bg-[#EA4D1C] text-white font-extrabold text-xs sm:text-sm uppercase px-7 py-3.5 shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send size={15} />
                    <span>ENVIAR MENSAJE</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactoPage;
