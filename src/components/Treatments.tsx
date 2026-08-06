import {
  Activity,
  AlignCenter,
  Anchor,
  ArrowUpRight,
  Baby,
  Gem,
  Siren,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { treatments } from "@/lib/data";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Sparkles,
  Sun,
  AlignCenter,
  Anchor,
  Gem,
  Activity,
  Baby,
  Siren,
};

export default function Treatments() {
  return (
    <section id="tratamientos" className="bg-mist-50 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-turquoise-500">
            Tratamientos
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-petrol-950 sm:text-4xl">
            Soluciones completas para cada etapa de tu sonrisa
          </h2>
          <p className="mt-4 text-balance leading-relaxed text-ink-500">
            Desde la prevención hasta la estética avanzada, contamos con el
            tratamiento indicado para cada necesidad.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map((treatment, i) => {
            const Icon = icons[treatment.icon];
            return (
              <Reveal key={treatment.name} delay={(i % 4) * 0.08}>
                <div className="group relative flex h-full flex-col rounded-2xl bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-petrol-800 text-white transition-colors duration-300 group-hover:bg-turquoise-500">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-petrol-950">
                    {treatment.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                    {treatment.description}
                  </p>
                  <a
                    href="#contacto"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol-800 transition-colors duration-300 group-hover:text-turquoise-500"
                  >
                    Más información
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
