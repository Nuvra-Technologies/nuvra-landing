"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "bg-white/85 border-gray-200 shadow-[0_8px_30px_-12px_rgba(41,40,94,0.18)]" : "bg-white/60 border-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-lg md:text-xl font-semibold tracking-tight"
        >
          <Image
            src="/nuvra.png"
            alt="Logo de Nuvra Technologies"
            width={30}
            height={30}
            className="h-[30px] w-auto"
            priority
          />
          <span className="whitespace-nowrap">
            Nuvra Technologies
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="nav-link">Inicio</Link>
          <Link href="/servicios" className="nav-link">Servicios</Link>
          <Link href="/proyectos" className="nav-link">Proyectos</Link>
          <Link href="/quienes-somos" className="nav-link">Nosotros</Link>
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contacto"
          className="hidden md:inline-flex items-center rounded-full bg-gradient-to-r from-[#29285e] to-[#156bb3] px-5 py-2 text-sm font-semibold text-white transition btn-shine"
        >
          Pedí presupuesto
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="md:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-8 flex flex-col gap-6 text-base font-medium">
      
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="py-3 border-b border-gray-100"
            >
              Inicio
            </Link>
      
            <Link
              href="/servicios"
              onClick={() => setOpen(false)}
              className="py-3 border-b border-gray-100"
            >
              Servicios
            </Link>

            <Link
              href="/proyectos"
              onClick={() => setOpen(false)}
              className="py-3 border-b border-gray-100"
            >
              Proyectos
            </Link>
      
            <Link
              href="/quienes-somos"
              onClick={() => setOpen(false)}
              className="py-3 border-b border-gray-100"
            >
              Nosotros
            </Link>
      
            <Link
              href="/contacto"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-gradient-to-r from-[#29285e] to-[#156bb3] px-6 py-3 text-white text-center font-semibold btn-shine"
            >
              Pedí presupuesto
            </Link>
      
          </div>
        </div>
      )}
    </header>
  );
}