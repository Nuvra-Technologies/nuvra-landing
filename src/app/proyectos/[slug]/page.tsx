import { trabajos } from "@/data/works";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;

    const proyecto = trabajos.find((p) => p.slug === slug);

    if (!proyecto) return {};

    return createMetadata({
        title: `${proyecto.titulo} | Caso de éxito | Nuvra Technologies`,
        description: proyecto.descripcion,
        path: `/proyectos/${slug}`,
        image: proyecto.mockupSlug,
    });
}

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    return trabajos.map((trabajo) => ({
        slug: trabajo.slug,
    }));
}

export default async function ProyectoPage({ params }: Props) {
    const { slug } = await params;

    const proyecto = trabajos.find(
        (p) => p.slug === slug
    );

    if (!proyecto) return notFound();

    const index = trabajos.indexOf(proyecto);
    const siguiente = trabajos[(index + 1) % trabajos.length];

    return (
    <section className="py-32">
        <div className="container mx-auto max-w-4xl px-6">

            <p className="text-sm uppercase tracking-wide text-neutral-500">
                {proyecto.categoria}
            </p>

            <h1 className="mt-2 text-4xl font-semibold">
                {proyecto.titulo}
            </h1>

            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
                {proyecto.descripcion}
            </p>

            {/* Mockup flotante */}
            <div className="mt-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white pointer-events-none" />
                
                <div className="relative mx-auto max-w-5xl">
                    <div className="w-full h-auto object-cover translate-y-4 hover:translate-y-0 transition-transform duration-700 ease-out">
                        <Image
                            src={proyecto.mockupSlug}
                            alt={`Mockup del proyecto ${proyecto.titulo}`}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 896px) 100vw, 896px"
                            priority
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Info secundaria */}
            <div className="mt-10 grid grid-cols-2 gap-8 text-sm">
                <div>
                    <p className="font-medium">Cliente</p>
                    <p className="text-neutral-600">{proyecto.cliente}</p>
                </div>

                <div>
                    <p className="font-medium">Industria</p>
                    <p className="text-neutral-600">{proyecto.industria}</p>
                </div>

                <div>
                    <p className="font-medium">Año</p>
                    <p className="text-neutral-600">{proyecto.año}</p>
                </div>

                <div>
                    <p className="font-medium">Servicios</p>
                    <p className="text-neutral-600">
                        {proyecto.servicios.join(" · ")}
                    </p>
                </div>
            </div>

            {/* Case study */}
            <div className="mt-16 space-y-12">
                <div>
                    <h2 className="text-2xl font-semibold">El desafío</h2>
                    <p className="mt-4 text-neutral-600 leading-relaxed">
                        {proyecto.desafio}
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold">La solución</h2>
                    <p className="mt-4 text-neutral-600 leading-relaxed">
                        {proyecto.solucion}
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold">Resultados</h2>
                    <p className="mt-4 text-neutral-600 leading-relaxed">
                        {proyecto.resultado}
                    </p>
                    {proyecto.impacto?.length > 0 && (
                        <ul className="mt-6 space-y-2 text-neutral-700">
                            {proyecto.impacto.map((i) => <li key={i}>✓ {i}</li>)}
                        </ul>
                    )}
                </div>

                {proyecto.tecnologias?.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-semibold">Tecnologías</h2>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {proyecto.tecnologias.map((t) => (
                                <li key={t} className="rounded-full border border-neutral-300 px-3 py-1 text-sm text-neutral-700">{t}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {proyecto.url && (
                    <a
                        href={proyecto.url}
                        target="_blank"
                        rel="noopener"
                        className="inline-block font-medium text-[#156bb3] hover:underline"
                    >
                        Ver el sitio en vivo ↗
                    </a>
                )}
            </div>

            {/* CTA */}
            <div className="mt-20 rounded-3xl bg-gradient-to-r from-[#29285e] to-[#156bb3] p-10 md:p-14 text-white">
                <h2 className="text-3xl font-semibold">¿Querés algo así para tu negocio?</h2>
                <p className="mt-4 text-white/90">Contanos tu idea y te enviamos un presupuesto sin compromiso.</p>
                <Link
                    href="/contacto"
                    className="inline-block mt-8 px-8 py-4 rounded-xl bg-white text-[#29285e] font-semibold hover:scale-[1.02] transition"
                >
                    Pedí tu presupuesto gratis
                </Link>
            </div>

            {siguiente !== proyecto && (
                <Link
                    href={`/proyectos/${siguiente.slug}`}
                    className="mt-12 flex items-center justify-between rounded-2xl border border-neutral-200 p-6 hover:border-[#156bb3] transition"
                >
                    <span>
                        <span className="block text-sm text-neutral-500">Siguiente proyecto</span>
                        <span className="text-lg font-semibold">{siguiente.titulo}</span>
                    </span>
                    <span aria-hidden>→</span>
                </Link>
            )}

        </div>
    </section>
    );
}