import { createMetadata } from "@/lib/seo";
import ServiciosContent from "@/sections/servicios/ServiciosContent";
import { generateServicesSchema } from "@/lib/servicesSchema";

export const metadata = createMetadata({
  title: "Desarrollo web y software a medida en Tucumán | Nuvra Technologies",
  description:
    "Sistemas a medida, webs institucionales, landing pages, tiendas online y automatizaciones para pymes de Tucumán y todo Argentina.",
  path: "/servicios",
});

export default function ServiciosPage() {
  const schema = generateServicesSchema();

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <ServiciosContent />
    </section>
  );
}