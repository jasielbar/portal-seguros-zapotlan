import Image from "next/image";

import Header from "../components/layout/Header";
import FormularioEmision from "../components/forms/emision/FormularioEmision";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />

      <section className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 md:px-8">
        <div className="mb-8 overflow-hidden rounded-2xl shadow-lg">
          <Image
            src="/banners/banner-emision.png"
            alt="Emisión de pólizas"
            width={1600}
            height={450}
            className="h-auto w-full object-cover"
            priority
          />
        </div>

        <p className="mb-8 text-base text-slate-600">
          Complete la información del contratante y del vehículo para
          generar la solicitud de emisión.
        </p>

        <FormularioEmision />
      </section>
    </main>
  );
}