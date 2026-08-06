import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-mist-50 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-turquoise-500">
            Testimonios
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-petrol-950 sm:text-4xl">
            Lo que dicen nuestros pacientes
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-card">
                <Quote size={26} className="text-celeste-400" />
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className="fill-turquoise-500 text-turquoise-500"
                    />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                  “{t.quote}”
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-petrol-950">
                      {t.name}
                    </p>
                    <p className="text-xs text-ink-500">{t.treatment}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
