import Image from "next/image";
import { Award, HeartHandshake, Microscope, Users } from "lucide-react";
import { unsplash } from "@/lib/images";
import Reveal from "./Reveal";

const pillars = [
  {
    icon: Users,
    title: "Profesionales especializados",
    text: "Un equipo multidisciplinario formado en las mejores instituciones, en constante actualización.",
  },
  {
    icon: Microscope,
    title: "Tecnología avanzada",
    text: "Escáner intraoral, radiografía digital y planificación 3D para diagnósticos precisos.",
  },
  {
    icon: HeartHandshake,
    title: "Atención personalizada",
    text: "Cada plan de tratamiento se diseña a medida, respetando tiempos y objetivos de cada paciente.",
  },
  {
    icon: Award,
    title: "Calidad garantizada",
    text: "Materiales premium y protocolos estrictos de bioseguridad en cada procedimiento.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-white py-24 lg:py-32">
      <div className="container-px grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
            <Image
              src={unsplash("1606811841689-23dfddce3e95", 1200)}
              alt="Equipo de Aura Dental trabajando"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-6 -top-6 hidden w-48 rounded-2xl bg-petrol-800 p-5 text-white shadow-soft sm:block lg:-right-10">
            <p className="font-display text-3xl font-extrabold">15+</p>
            <p className="mt-1 text-sm text-celeste-200">
              años acompañando sonrisas
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-widest text-turquoise-500">
              Sobre nosotros
            </span>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-petrol-950 sm:text-4xl">
              Una clínica pensada para transformar tu experiencia odontológica
            </h2>
            <p className="mt-6 leading-relaxed text-ink-500">
              Aura Dental nació con un propósito claro: que cuidar tu sonrisa
              sea una experiencia tranquila, moderna y humana. Desde nuestros
              primeros consultorios, combinamos tecnología de vanguardia con
              un trato cercano, formando un equipo de especialistas que
              acompaña a cada paciente en cada etapa de su tratamiento.
            </p>
            <p className="mt-4 leading-relaxed text-ink-500">
              Hoy somos una referencia en odontología integral, con
              instalaciones diseñadas para tu comodidad y protocolos que
              garantizan resultados duraderos, siempre con la calidez que nos
              caracteriza desde el primer día.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.1 + i * 0.08}>
                <div className="group rounded-2xl border border-petrol-900/8 p-5 transition-all duration-300 hover:border-celeste-300 hover:shadow-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-celeste-100 text-petrol-800 transition-colors duration-300 group-hover:bg-petrol-800 group-hover:text-white">
                    <pillar.icon size={20} strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-petrol-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
