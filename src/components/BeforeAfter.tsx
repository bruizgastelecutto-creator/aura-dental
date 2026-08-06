import { beforeAfter } from "@/lib/data";
import Reveal from "./Reveal";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function BeforeAfter() {
  return (
    <section id="resultados" className="bg-petrol-950 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-turquoise-400">
            Resultados reales
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Antes y después
          </h2>
          <p className="mt-4 text-balance leading-relaxed text-celeste-200">
            Deslizá cada imagen para descubrir la transformación de nuestros
            pacientes.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {beforeAfter.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                title={item.title}
              />
              <p className="mt-4 text-center font-display font-semibold text-white">
                {item.title}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
