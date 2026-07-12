import Image from "next/image";

const menuItems = [
  "Dashboard",
  "Emisión de pólizas",
  "Siniestros",
  "Clientes",
  "Renovaciones",
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-72 flex-col bg-[#071d36] px-5 py-7 text-white">
      <div className="border-b border-white/10 pb-7">
        <Image
  src="/logos/logo-sidebar.png"
  alt="Seguros Zapotlán"
  width={240} // Subimos el ancho base aquí también
  height={100}
  priority
  className="mx-auto h-auto w-auto max-w-[240px] object-contain bg-transparent"
  style={{ backgroundColor: 'transparent' }} 
/>
        <p className="mt-3 text-center text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
          Portal operativo
        </p>
      </div>

      <nav className="mt-7 space-y-2">
        {menuItems.map((item) => {
          const active = item === "Emisión de pólizas";

          return (
            <button
              key={item}
              type="button"
              className={[
                "w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition",
                active
                  ? "bg-white text-[#071d36] shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white",
              ].join(" ")}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 pt-5">
        <p className="text-sm font-semibold">Jasiel Barocio</p>
        <p className="mt-1 text-xs text-slate-400">Administrador</p>
      </div>
    </aside>
  );
}