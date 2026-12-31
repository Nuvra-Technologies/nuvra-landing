import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesFull } from "@/data/services";
import { createMetadata } from "@/lib/seo";

type Props = {
    params: Promise<{ slug: string }>;
};

const SITE_URL = "https://nuvratg.com";

export function generateStaticParams() {
    return servicesFull.map((s) => ({ slug: s.slug! }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const service = servicesFull.find((s) => s.slug === slug);
    if (!service) return {};

    return createMetadata({
        title: `${service.title} en Tucumán y Argentina | Nuvra Technologies`,
        description: `${service.shortDescription} ${service.fullDescription}`.slice(0, 158),
        path: `/servicios/${slug}`,
    });
}

export default async function ServicioPage({ params }: Props) {
    const { slug } = await params;
    const service = servicesFull.find((s) => s.slug === slug);
    if (!service) notFound();

    const url = `${SITE_URL}/servicios/${slug}`;
    const schema = [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.fullDescription,
            url,
            serviceType: service.category,
            provider: { "@type": "Organization", name: "Nuvra Technologies", url: SITE_URL },
            areaServed: [
                { "@type": "AdministrativeArea", name: "Tucumán" },
                { "@type": "Country", name: "Argentina" },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE_URL}/servicios` },
                { "@type": "ListItem", position: 3, name: service.title, item: url },
            ],
        },
    ];

    const others = servicesFull.filter((s) => s.slug !== slug).slice(0, 3);

    return (
        <section className="py-32">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            <div className="container mx-auto max-w-4xl px-6">
                <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
                    <Link href="/servicios" className="hover:text-black">Servicios</Link>
                    {" / "}
                    <span>{service.title}</span>
                </nav>

                <p className="mt-6 text-sm font-semibold text-[#156bb3] uppercase">
                    {service.category}
                </p>
                <h1 className="mt-2 text-4xl md:text-5xl font-semibold leading-tight">
                    {service.title} en Tucumán y todo Argentina
                </h1>
                <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
                    {service.fullDescription}
                </p>

                <div className="mt-16 grid md:grid-cols-2 gap-10">
                    <div>
                        <h2 className="text-2xl font-semibold">Qué incluye</h2>
                        <ul className="mt-6 space-y-3 text-neutral-600">
                            {service.features?.map((f) => <li key={f}>✓ {f}</li>)}
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-8">
                        <h2 className="text-2xl font-semibold">Ideal para</h2>
                        <ul className="mt-6 space-y-3 text-neutral-600">
                            {service.idealFor?.map((i) => <li key={i}>• {i}</li>)}
                        </ul>
                    </div>
                </div>

                <div className="mt-20 rounded-3xl bg-gradient-to-r from-[#29285e] to-[#156bb3] p-10 md:p-14 text-white">
                    <h2 className="text-3xl font-semibold">¿Necesitás {service.title.toLowerCase()}?</h2>
                    <p className="mt-4 text-white/90">
                        Contanos tu idea y te enviamos un presupuesto sin compromiso.
                    </p>
                    <Link
                        href="/contacto"
                        className="inline-block mt-8 px-8 py-4 rounded-xl bg-white text-[#29285e] font-semibold hover:scale-[1.02] transition"
                    >
                        Pedí tu presupuesto gratis
                    </Link>
                </div>

                <div className="mt-20">
                    <h2 className="text-2xl font-semibold">Otros servicios</h2>
                    <ul className="mt-6 grid sm:grid-cols-3 gap-4">
                        {others.map((s) => (
                            <li key={s.slug}>
                                <Link
                                    href={`/servicios/${s.slug}`}
                                    className="block h-full rounded-xl border border-neutral-200 p-5 hover:border-[#156bb3] transition"
                                >
                                    <p className="font-semibold">{s.title}</p>
                                    <p className="mt-2 text-sm text-neutral-600">{s.shortDescription}</p>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
