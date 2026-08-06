import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { navLinks, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-petrol-950 pt-20 text-celeste-200">
      <div className="container-px grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#inicio" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-turquoise-500 text-petrol-950">
              <Sparkles size={18} strokeWidth={2.2} />
            </span>
            <span className="font-display text-lg font-bold text-white">
              Aura Dental
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-celeste-200/80">
            Tecnología de última generación y atención personalizada para que
            sonrías con confianza.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-xs font-bold transition-colors duration-300 hover:bg-turquoise-500 hover:text-petrol-950"
            >
              IG
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-xs font-bold transition-colors duration-300 hover:bg-turquoise-500 hover:text-petrol-950"
            >
              FB
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Enlaces rápidos
          </h3>
          <ul className="mt-5 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-celeste-200/80 transition-colors hover:text-turquoise-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Contacto
          </h3>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-celeste-200/80">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-turquoise-400" />
              {site.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-turquoise-400" />
              <a href={site.phoneHref} className="hover:text-turquoise-400">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-turquoise-400" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-turquoise-400"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Horarios
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-celeste-200/80">
            <li className="flex justify-between gap-4">
              <span>Lun a Vie</span>
              <span className="font-medium text-white">09:00–20:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sábados</span>
              <span className="font-medium text-white">09:00–14:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Domingos</span>
              <span className="font-medium text-white">Cerrado</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-px flex flex-col items-center justify-between gap-3 text-xs text-celeste-200/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aura Dental. Todos los derechos
            reservados.
          </p>
          <p>Diseño y desarrollo por ZyntaxWeb</p>
        </div>
      </div>
    </footer>
  );
}
