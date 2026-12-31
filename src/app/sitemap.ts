import { MetadataRoute } from "next";
import { trabajos } from "@/data/works";
import { servicesFull } from "@/data/services";

const baseUrl = "https://nuvratg.com";

// Actualizar a mano cuando cambie el contenido. Una fecha que cambia en cada build Google la ignora.
const LAST_UPDATE = new Date("2026-12-31");

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = [
        "",
        "/servicios",
        "/proyectos",
        "/quienes-somos",
        "/equipo",
        "/faq",
        "/contacto",
    ];

    return [
        ...staticRoutes.map((route) => ({
            url: `${baseUrl}${route}`,
            lastModified: LAST_UPDATE,
            priority: route === "" ? 1 : 0.7,
        })),
        ...servicesFull.map((s) => ({
            url: `${baseUrl}/servicios/${s.slug}`,
            lastModified: LAST_UPDATE,
            priority: 0.8,
        })),
        ...trabajos.map((t) => ({
            url: `${baseUrl}/proyectos/${t.slug}`,
            lastModified: LAST_UPDATE,
            priority: 0.6,
        })),
    ];
}
