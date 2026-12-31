export function generateOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nuvra Technologies",
        url: "https://nuvratg.com",
        logo: "https://nuvratg.com/nuvra.png",
        image: "https://nuvratg.com/og/og-image.png",
        telephone: "+5493816709781",
        description:
            "Empresa de desarrollo de software especializada en sistemas a medida y soluciones digitales para empresas en Argentina.",
        areaServed: {
            "@type": "Country",
            name: "Argentina",
        },
        address: {
            "@type": "PostalAddress",
            addressCountry: "AR",
            addressRegion: "Tucumán",
            addressLocality: "San Miguel de Tucumán",
        },
        sameAs: [
            "https://www.instagram.com/nuvratg",
            "https://linkedin.com/in/nuvra-technologies-0563913a3",
        ],
    };
}