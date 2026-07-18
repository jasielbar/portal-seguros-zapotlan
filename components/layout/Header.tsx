"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const menuItems = [
  "Home",
  "Dashboard",
  "Emisión de pólizas",
  "Siniestros",
  "Clientes",
  "Renovaciones",
];

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const cerrarConEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    document.addEventListener("keydown", cerrarConEscape);

    return () => {
      document.removeEventListener("keydown", cerrarConEscape);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-28 w-full items-center justify-between bg-[#071d36] px-5 shadow-lg md:px-8">
        <button
          type="button"
          onClick={() => setMenuAbierto(true)}
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/20 text-white transition hover:bg-white/10"
        >
          <span className="h-0.5 w-6 rounded-full bg-white" />
          <span className="h-0.5 w-6 rounded-full bg-white" />
          <span className="h-0.5 w-6 rounded-full bg-white" />
        </button>

        <div className="flex h-24 w-[420px] max-w-[65vw] items-center justify-end overflow-visible">
          <Image
            src="/logos/logo-sidebar.png"
            alt="Seguros Zapotlán"
            width={520}
            height={180}
            priority
            className="h-24 w-auto max-w-none object-contain"
          />
        </div>
      </header>

      {menuAbierto && (
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuAbierto(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <aside className="relative flex min-h-screen w-80 max-w-[85vw] flex-col bg-[#071d36] px-5 py-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-lg font-bold">Menú</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  Portal operativo
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMenuAbierto(false)}
                aria-label="Cerrar menú"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-2xl leading-none transition hover:bg-white/10"
              >
                ×
              </button>
            </div>

            <nav className="mt-6 space-y-2">
              {menuItems.map((item) => {
                const activo = item === "Emisión de pólizas";

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMenuAbierto(false)}
                    className={[
                      "w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition",
                      activo
                        ? "bg-white text-[#071d36] shadow-sm"
                        : "text-slate-200 hover:bg-white/10 hover:text-white",
                    ].join(" ")}
                  >
                    {item}
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-white/10 pt-5">
              <p className="text-sm font-semibold">
                Jaime Jasiel Barocio Gómez
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Administrador
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}