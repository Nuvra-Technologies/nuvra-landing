import { servicesFull } from "@/data/services";

const SITE_URL = "https://nuvratg.com";

const areaServed = [
    { "@type": "AdministrativeArea", name: "Tucumán" },
    { "@type": "Country", name: "Argentina" },
];

export function generateServicesSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#services`,
        name: "Nuvra Technologies",
        url: SITE_URL,
        image: `${SITE_URL}/og/og-image.png`,
        telephone: "+5493816709781",
        address: {
            "@type": "PostalAddress",
            addressLocality: "San Miguel de Tucumán",
            addressRegion: "Tucumán",
            addressCountry: "AR",
        },
        description:
            "Empresa de desarrollo web y software a medida en Tucumán que ayuda a pymes de Argentina a digitalizar procesos, automatizar tareas y vender online.",
        areaServed,
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Servicios de desarrollo web y software",
            itemListElement: servicesFull.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: s.title,
                    description: s.fullDescription,
                    url: `${SITE_URL}/servicios/${s.slug}`,
                    areaServed,
                },
            })),
        },
    };
}
