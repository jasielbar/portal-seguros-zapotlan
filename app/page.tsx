import Image from "next/image";
import Sidebar from "../components/layout/Sidebar";
// AQUÍ IMPORTAMOS TU NUEVO FORMULARIO CON SUPERPODERES
import FormularioEmision from "../components/forms/emision/FormularioEmision";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 p-8">
          <div className="mb-8 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/banners/banner-emision.png"
              alt="Emisión de pólizas"
              width={1600}
              height={450}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          <p className="mb-8 text-base text-slate-600">
            Complete la información del contratante y del vehículo para generar la solicitud de emisión.
          </p>

          {/* AQUÍ SE RENDERIZA TODO EL FORMULARIO MODULARIZADO */}
          <FormularioEmision />
          
        </section>
      </div>
    </main>
  );
}