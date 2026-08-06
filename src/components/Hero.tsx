"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { unsplash } from "@/lib/images";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-mist-50 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-celeste-200/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-turquoise-400/10 blur-3xl" />

      <div className="container-px relative grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-celeste-300 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-petrol-800 shadow-card">
            <Star size={14} className="fill-turquoise-500 text-turquoise-500" />
            Odontología de excelencia
          </div>

          <h1 className="font-display text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-petrol-950 sm:text-5xl lg:text-[3.4rem]">
            Aura Dental
          </h1>
          <p className="mt-4 font-display text-balance text-2xl font-semibold leading-tight text-petrol-800 sm:text-3xl">
            Tu sonrisa merece la mejor atención.
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-500 sm:text-lg">
            Tecnología de última generación, profesionales especializados y
            una atención pensada para que sonrías con confianza.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-petrol-800 px-7 py-4 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-petrol-700 hover:-translate-y-0.5"
            >
              Reservar Turno
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#tratamientos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-petrol-800/15 bg-white px-7 py-4 text-sm font-semibold text-petrol-900 transition-all duration-300 hover:border-petrol-800/40 hover:-translate-y-0.5"
            >
              Conocer Tratamientos
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 border-t border-petrol-900/10 pt-8">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} className="text-turquoise-500" />
              <span className="text-sm font-medium text-ink-700">
                Bioseguridad certificada
              </span>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Star size={20} className="fill-turquoise-500 text-turquoise-500" />
              <span className="text-sm font-medium text-ink-700">
                +8.500 pacientes atendidos
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={unsplash("1629909613654-28e377c37b09", 1400)}
              alt="Consultorio moderno de Aura Dental"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-950/30 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-2xl bg-white p-4 shadow-soft sm:block lg:-left-10"
          >
            <div className="flex -space-x-2">
              {["1494790108377-be9c29b29330", "1568602471122-7832951cc4c5", "1507003211169-0a1dd7228f2d"].map(
                (id) => (
                  <div
                    key={id}
                    className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-white"
                  >
                    <Image
                      src={unsplash(id, 100)}
                      alt="Paciente Aura Dental"
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                )
              )}
            </div>
            <p className="mt-2 text-xs font-medium text-ink-700">
              Pacientes felices confían en nosotros cada día
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
