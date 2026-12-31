import Link from "next/link";
import Image from "next/image";
import { servicesFull } from "@/data/services";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-16">
        {/* Marca */}
        <div className="flex flex-col gap-6 max-w-sm">
          <Link
            href="/"
            className="flex items-center gap-4 text-xl font-semibold tracking-tight"
          >
            <Image
              src="/nuvra.png"
              alt="Logo de Nuvra Technologies"
              width={32}
              height={32}
            />
            Nuvra Technologies
          </Link>

          <p className="text-neutral-600 text-sm leading-relaxed">
            Estudio de desarrollo de software a medida en Tucumán. Ayudamos a
            pymes de todo Argentina a digitalizar procesos y crecer con
            herramientas claras y escalables.
          </p>

          <p className="text-neutral-400 text-xs">Tucumán, Argentina</p>
        </div>

        {/* Servicios */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide">
            Servicios
          </h4>

          {servicesFull.slice(0, 5).map((s) => (
            <Link
              key={s.slug}
              href={`/servicios/${s.slug}`}
              className="text-neutral-600 hover:text-neutral-900 text-sm"
            >
              {s.title}
            </Link>
          ))}
        </div>

        {/* Navegación */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide">
            Navegación
          </h4>

          <Link
            href="/proyectos"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            Proyectos
          </Link>

          <Link
            href="/quienes-somos"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            Nosotros
          </Link>

          <Link
            href="/equipo"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            Equipo
          </Link>

          <Link
            href="/faq"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            Preguntas frecuentes
          </Link>
        </div>

        {/* Contacto */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide">
            Contacto
          </h4>

          <Link
            href="/contacto"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            Pedí tu presupuesto
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 hover:text-neutral-900 text-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 py-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Nuvra Technologies. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
