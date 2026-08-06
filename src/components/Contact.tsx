"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { hours, site } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="bg-white py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-turquoise-500">
            Contacto
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-petrol-950 sm:text-4xl">
            Reservá tu turno hoy mismo
          </h2>
          <p className="mt-4 text-balance leading-relaxed text-ink-500">
            Completá el formulario o escribinos directamente. Te respondemos
            a la brevedad.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-mist-50 p-6 shadow-card sm:p-8"
            >
              {submitted ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <CheckCircle2 size={48} className="text-turquoise-500" />
                  <h3 className="mt-4 font-display text-xl font-bold text-petrol-950">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-ink-500">
                    Gracias por escribirnos. Nuestro equipo se pondrá en
                    contacto a la brevedad para confirmar tu turno.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-petrol-800 underline underline-offset-4"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold text-ink-700"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Tu nombre"
                      className="rounded-xl border border-petrol-900/10 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-turquoise-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold text-ink-700"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="tu@email.com"
                      className="rounded-xl border border-petrol-900/10 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-turquoise-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="phone"
                      className="text-xs font-semibold text-ink-700"
                    >
                      Teléfono
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+54 9 11 0000-0000"
                      className="rounded-xl border border-petrol-900/10 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-turquoise-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reason"
                      className="text-xs font-semibold text-ink-700"
                    >
                      Motivo de la consulta
                    </label>
                    <select
                      id="reason"
                      name="reason"
                      required
                      defaultValue=""
                      className="rounded-xl border border-petrol-900/10 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-turquoise-500"
                    >
                      <option value="" disabled>
                        Seleccioná una opción
                      </option>
                      <option>Limpieza dental</option>
                      <option>Blanqueamiento</option>
                      <option>Ortodoncia</option>
                      <option>Implantes</option>
                      <option>Carillas</option>
                      <option>Endodoncia</option>
                      <option>Odontología infantil</option>
                      <option>Urgencia odontológica</option>
                      <option>Otra consulta</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold text-ink-700"
                    >
                      Mensaje (opcional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Contanos brevemente qué necesitás"
                      className="resize-none rounded-xl border border-petrol-900/10 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-turquoise-500"
                    />
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-petrol-800 px-7 py-4 text-sm font-semibold text-white shadow-card transition-colors duration-300 hover:bg-petrol-700 sm:col-span-2"
                  >
                    Enviar consulta
                    <Send size={16} />
                  </motion.button>
                </div>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-petrol-900/8 p-5 transition-all duration-300 hover:border-celeste-300 hover:shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-turquoise-500/15 text-turquoise-500">
                    <MessageCircle size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      WhatsApp
                    </p>
                    <p className="font-display font-bold text-petrol-950">
                      {site.whatsappDisplay}
                    </p>
                  </div>
                </a>
                <a
                  href={site.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-petrol-900/8 p-5 transition-all duration-300 hover:border-celeste-300 hover:shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-celeste-100 text-petrol-800">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      Teléfono
                    </p>
                    <p className="font-display font-bold text-petrol-950">
                      {site.phoneDisplay}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-petrol-900/8 p-5 transition-all duration-300 hover:border-celeste-300 hover:shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-celeste-100 text-petrol-800">
                    <Mail size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      Email
                    </p>
                    <p className="font-display font-bold text-petrol-950">
                      {site.email}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-petrol-900/8 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-celeste-100 text-petrol-800">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      Dirección
                    </p>
                    <p className="font-display font-bold text-petrol-950">
                      {site.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-petrol-900/8 p-5">
                <div className="flex items-center gap-2 text-petrol-950">
                  <Clock size={18} />
                  <h3 className="font-display font-bold">Horarios de atención</h3>
                </div>
                <ul className="mt-3 flex flex-col gap-2">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-ink-500">{h.day}</span>
                      <span className="font-semibold text-ink-900">
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative min-h-[180px] flex-1 overflow-hidden rounded-2xl border border-petrol-900/8">
                <iframe
                  src={site.mapEmbedSrc}
                  title="Ubicación de Aura Dental"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale-[15%]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
