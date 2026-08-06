import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { team } from "@/lib/data";
import Reveal from "./Reveal";

export default function Team() {
  return (
    <section id="equipo" className="bg-white py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-turquoise-500">
            Nuestro equipo
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-petrol-950 sm:text-4xl">
            Especialistas dedicados a tu sonrisa
          </h2>
          <p className="mt-4 text-balance leading-relaxed text-ink-500">
            Profesionales con formación continua y una misma vocación: tu
            bienestar.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-petrol-950/80 via-petrol-950/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-petrol-900">
                      <GraduationCap size={14} />
                      Especialista certificado
                    </span>
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-petrol-950">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-turquoise-500">
                  {member.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
