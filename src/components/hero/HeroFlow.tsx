import {
    Globe,
    Users,
    Briefcase,
    Code2,
    Zap,
    BarChart3,
    PlugZap,
} from "lucide-react";

// Gráfico del hero: todo lo de tu negocio entra a un software a medida y sale ordenado.
// Las coordenadas están en el viewBox 520x440; los nodos usan los mismos valores en %.
const W = 520;
const H = 440;

const hub = { x: 260, y: 215 };

const inputs = [
    { x: 78, y: 95, icon: Globe, label: "Tu web" },
    { x: 78, y: 215, icon: Users, label: "Clientes" },
    { x: 78, y: 335, icon: Briefcase, label: "Tu equipo" },
];

const outputs = [
    { x: 425, y: 95, icon: Zap, title: "Procesos automáticos", detail: "Menos trabajo manual" },
    { x: 425, y: 215, icon: BarChart3, title: "Datos en tiempo real", detail: "Para decidir mejor" },
    { x: 425, y: 335, icon: PlugZap, title: "Todo integrado", detail: "WhatsApp, pagos, APIs" },
];

const pct = (v: number, total: number) => `${(v / total) * 100}%`;
const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const mx = (a.x + b.x) / 2;
    return `M${a.x} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

const paths = [...inputs.map((i) => curve(i, hub)), ...outputs.map((o) => curve(hub, o))];

const card =
    "rounded-2xl border border-white bg-white/95 shadow-[0_8px_30px_rgba(41,40,94,0.08)]";

export default function HeroFlow() {
    return (
        <div
            role="img"
            aria-label="Tu web, tus clientes y tu equipo conectados a un software a medida que automatiza procesos, muestra datos en tiempo real e integra tus herramientas"
            className="relative w-[520px] h-[440px] shrink-0 [zoom:0.64] min-[400px]:[zoom:0.7] sm:[zoom:1] lg:[zoom:0.9] xl:[zoom:1]"
        >
            {/* Halo suave */}
            <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#29285e]/25 to-[#156bb3]/25 blur-3xl"
            />

            {/* Conexiones */}
            <svg
                aria-hidden
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
            >
                <defs>
                    <linearGradient id="flow-line" x1="0" x2="1">
                        <stop offset="0" stopColor="#29285e" />
                        <stop offset="1" stopColor="#156bb3" />
                    </linearGradient>
                </defs>
                {paths.map((d, i) => (
                    <g key={i}>
                        <path d={d} fill="none" stroke="#156bb3" strokeOpacity="0.15" strokeWidth="1.5" />
                        <path
                            d={d}
                            fill="none"
                            stroke="url(#flow-line)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="16 184"
                            className="animate-flow"
                            style={{ animationDelay: `${i < inputs.length ? i * 0.4 : 1.4 + (i - inputs.length) * 0.4}s` }}
                        />
                    </g>
                ))}
            </svg>

            {/* Entradas */}
            {inputs.map((n, i) => (
                <Node key={n.label} x={n.x} y={n.y}>
                    <div
                        className={`${card} animate-float flex items-center gap-2 px-3.5 py-2.5`}
                        style={{ animationDelay: `${i * 0.8}s` }}
                    >
                        <n.icon size={16} className="text-[#29285e]" />
                        <span className="text-sm font-medium text-neutral-800 whitespace-nowrap">{n.label}</span>
                    </div>
                </Node>
            ))}

            {/* Software a medida */}
            <Node x={hub.x} y={hub.y}>
                <div className="relative">
                    <span aria-hidden className="absolute inset-0 rounded-[28px] bg-[#156bb3]/30 animate-ping-slow" />
                    <div className="relative flex flex-col items-center gap-1.5 rounded-[28px] bg-gradient-to-br from-[#29285e] to-[#156bb3] px-6 py-5 text-white shadow-[0_20px_50px_-10px_rgba(21,107,179,0.55)] ring-1 ring-white/20">
                        <Code2 size={28} strokeWidth={1.75} />
                        <span className="text-sm font-semibold whitespace-nowrap">Tu software</span>
                        <span className="text-[11px] text-white/75 -mt-1">a medida</span>
                    </div>
                </div>
            </Node>

            {/* Resultados */}
            {outputs.map((o, i) => (
                <Node key={o.title} x={o.x} y={o.y}>
                    <div
                        className={`${card} animate-float flex w-[180px] items-center gap-2.5 p-3`}
                        style={{ animationDelay: `${0.4 + i * 0.8}s` }}
                    >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#29285e]/10 to-[#156bb3]/15 text-[#156bb3]">
                            <o.icon size={18} />
                        </span>
                        <span className="min-w-0 text-left">
                            <span className="block text-xs font-semibold text-neutral-900 leading-tight">{o.title}</span>
                            <span className="block text-[11px] leading-snug text-neutral-500 mt-0.5">{o.detail}</span>
                        </span>
                    </div>
                </Node>
            ))}

            <p className="absolute bottom-2 left-0 right-0 text-center text-xs text-neutral-500">
                Todo tu negocio, <span className="font-semibold text-neutral-800">conectado en un solo lugar</span>
            </p>
        </div>
    );
}

function Node({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
    return (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: pct(x, W), top: pct(y, H) }}
        >
            {children}
        </div>
    );
}
