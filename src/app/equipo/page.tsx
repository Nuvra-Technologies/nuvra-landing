import { createMetadata } from "@/lib/seo";
import EquipoContent from "@/sections/equipo/EquipoContent";

export const metadata = createMetadata({
    title: "Nuestro equipo | Nuvra Technologies",
    description:
        "Conocé al equipo de Nuvra Technologies: desarrolladores de software a medida en Tucumán, Argentina.",
    path: "/equipo"
});

export default function EquipoPage() {
    return <EquipoContent />
}
