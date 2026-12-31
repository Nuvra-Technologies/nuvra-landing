import Hero from "@/sections/home/Hero";
import QuienesSomosPreview from "@/sections/home/QuienesSomosPreview";
import EquipoPreview from "@/sections/home/EquipoPreview";
import ServiciosPreview from "@/sections/home/ServiciosPreview";
import FAQPreview from "@/sections/home/FAQPreview";
import WhyChooseUsPreview from "@/sections/home/WhyChooseUs";
import TrabajosCarousel from "@/sections/trabajos/TrabajosCarousel";
import Contacto from "@/sections/home/Contacto";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Desarrollo de Software a Medida en Tucumán | Nuvra Technologies",
  description:
    "Empresa de desarrollo de software en Tucumán: sistemas a medida, páginas web y tiendas online para pymes de todo Argentina. Pedí tu presupuesto gratis.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuienesSomosPreview />
      <ServiciosPreview />
      <TrabajosCarousel />
      <section className="px-6">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-[#29285e] to-[#156bb3] p-10 md:p-14 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">¿Querés un proyecto así para tu negocio?</h2>
            <p className="mt-3 text-white/90">Contanos tu idea y te respondemos con un presupuesto sin compromiso.</p>
          </div>
          <Link
            href="/contacto"
            className="shrink-0 px-7 py-3.5 rounded-xl bg-white text-[#29285e] font-semibold text-center hover:scale-[1.02] transition"
          >
            Pedí tu presupuesto gratis
          </Link>
        </div>
      </section>
      <WhyChooseUsPreview />
      <EquipoPreview />
      <FAQPreview />
      <Contacto />
    </>
  );
}
