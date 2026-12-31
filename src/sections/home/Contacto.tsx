import { WHATSAPP_URL } from "@/lib/whatsapp";

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-0 max-w-6xl">
        {/* HEADER */}
        <div className="max-w-3xl mb-20">
          <p className="eyebrow">
            CONTACTO
          </p>
          <h2 className="mt-2 text-4xl md:text-5xl font-semibold leading-tight">
            Hablemos de tu próximo proyecto
          </h2>
          <p className="mt-6 text-neutral-500 text-lg leading-relaxed">
            Contanos qué necesitás y te ayudamos a transformar tu idea en una
            solución digital clara, moderna y escalable.
          </p>
        </div>
        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* INFO CARD */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 shadow-sm">
            <div className="rounded-2xl bg-gradient-to-r from-[#29285e] to-[#156bb3] p-6 text-white">
              <h2 className="text-xl md:text-2xl font-semibold">
                Hablemos de tu proyecto
              </h2>
              <p className="mt-2 text-white/90 leading-relaxed">
                Ya sea una landing, una web corporativa o un sistema a medida,
                estamos listos para acompañarte.
              </p>
            </div>
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                  WhatsApp
                </h3>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-neutral-600 hover:text-black transition"
                >
                  +54 9 381 670 9781
                </a>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                  LinkedIn
                </h3>
                <a
                  href="https://linkedin.com/in/nuvra-technologies-0563913a3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-neutral-600 hover:text-black transition break-all"
                >
                  linkedin.com/in/nuvra-technologies
                </a>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                  Instagram
                </h3>
                <a
                  href="https://www.instagram.com/nuvratg?igsh=MXRnbnV6ajBidXY3-cA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-neutral-600 hover:text-black transition break-all"
                >
                  instagram.com/nuvratg
                </a>
              </div>
            </div>
            <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-4">
              <p className="text-sm text-neutral-500 leading-relaxed">
                <span className="font-medium text-black">Tip:</span> Si nos
                compartís objetivo, tiempos y contexto del proyecto, podemos
                orientarte mejor desde el primer mensaje.
              </p>
            </div>
          </div>
          {/* Columna derecha: WhatsApp */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              Escribinos por WhatsApp
            </h2>
            <p className="mt-2 text-sm md:text-base text-gray-600">
              Es la forma más rápida de hablar con nosotros. Para orientarte
              mejor, contanos:
            </p>
            <ul className="mt-6 space-y-3 text-neutral-600">
              <li>• Qué problema querés resolver</li>
              <li>• Si ya tenés algo desarrollado</li>
              <li>• Plazo estimado</li>
              <li>• Presupuesto aproximado (si lo tenés)</li>
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#29285e] to-[#156bb3] px-7 py-3.5 text-sm font-medium text-white shadow-lg hover:scale-[1.02] transition btn-shine"
            >
              Abrir WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
