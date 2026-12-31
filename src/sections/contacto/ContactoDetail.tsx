"use client";

import FadeIn from "@/components/motion/FadeIn";
import Contacto from "../home/Contacto";

export default function ContactoDetail() {
  return (
    <section className="relative py-32 overflow-hidden">

      <div className="container mx-auto px-6 lg:px-0 max-w-6xl flex flex-col gap-24">

        {/* Header */}
        <div className="max-w-3xl">
          <FadeIn>
            <p className="eyebrow">
              CONTACTO
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight mt-2 tracking-tight">
              Contanos tu proyecto y lo analizamos juntos
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-6 text-neutral-500 text-lg leading-relaxed">
              Respondemos en menos de 24 horas hábiles. Si tu proyecto encaja
              con lo que hacemos, coordinamos una reunión inicial sin costo
              para definir alcance y próximos pasos.
            </p>
          </FadeIn>
        </div>

        {/* Expectativas */}
        <FadeIn>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 shadow-sm">
            <h2 className="text-2xl font-semibold">
              ¿Qué sucede después de enviarnos tu mensaje?
            </h2>

            <ol className="mt-6 space-y-4 text-neutral-600">
              <li>1️⃣ Revisamos tu mensaje y contexto.</li>
              <li>2️⃣ Te respondemos por WhatsApp para profundizar detalles.</li>
              <li>3️⃣ Si es necesario, coordinamos una reunión inicial.</li>
              <li>4️⃣ Definimos alcance, tiempos y presupuesto claro.</li>
            </ol>
          </div>
        </FadeIn>

        {/* WhatsApp y redes */}
        <Contacto />

      </div>
    </section>
  );
}