import Image from "next/image";
import Sidebar from "../components/layout/Sidebar";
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

          <form className="space-y-6">
            <Card title="Solicitar póliza">
              <Field label="No. de cotización" />
              <Field label="Fecha de cotización" type="date" />

              <Select
                label="Forma de pago"
                options={[
                  "Anual",
                  "Semestral",
                  "Trimestral",
                  "Mensual",
                  "6 MSI",
                  "12 MSI",
                ]}
              />

              <Field label="Inicio vigencia" type="date" />
              <Field label="Fin vigencia" type="date" />
            </Card>

            <Card title="Datos del vehículo">
              <Field label="Llave vehículo" />
              <Field label="Tipo" />
              <Field label="Marca" />
              <Field label="Modelo" />
              <Field label="Submarca" />

              <Field
                label="Versión / Transmisión"
                className="md:col-span-2"
              />

              <Field label="Color" />

              <Field
                label="No. Serie / VIN"
                className="md:col-span-2"
              />

              <Field label="No. de motor" />
              <Field label="Placas" />
            </Card>

            <Card title="Datos del contratante">
              <Select
                label="Tipo de persona"
                options={["Física", "Moral"]}
              />

              <Field label="RFC" />
              <Field label="Apellidos" />
              <Field label="Nombre(s)" />
              <Field label="Fecha de nacimiento" type="date" />

              <Select
                label="Ocupación"
                options={[
                  "Profesionista",
                  "Empleado",
                  "Comerciante",
                  "Empresario",
                  "Estudiante",
                  "Otro",
                ]}
              />

              <Select
                label="Sexo"
                options={["Hombre", "Mujer"]}
              />

              <Select
                label="Estado civil"
                options={[
                  "Soltero/a",
                  "Casado/a",
                  "Divorciado/a",
                  "Viudo/a",
                  "Unión libre",
                ]}
              />

              <Field
                label="CURP"
                className="md:col-span-2"
              />

              <Select
                label="Actividad política"
                options={["No", "Sí"]}
              />
            </Card>

            <Card title="Domicilio">
              <Field label="Código postal" />

              <Select
                label="Colonia"
                options={[]}
              />

              <Field
                label="Dirección / Calle"
                className="md:col-span-2"
              />

              <Field label="Número exterior" />
              <Field label="Número interior" />
              <Field label="País" />
              <Field label="Estado" />
              <Field label="Municipio / Delegación" />
              <Field label="Ciudad / Población" />
              <Field label="País de nacimiento" />
              <Field label="Nacionalidad" />
            </Card>

            <Card title="Contacto">
              <Field label="Celular" />

              <Field
                label="Correo electrónico"
                type="email"
                className="md:col-span-2"
              />

              <div className="md:col-span-4">
                <label className="mb-2 block text-sm font-bold text-[#071d36]">
                  Observaciones
                </label>

                <textarea className="min-h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10" />
              </div>
            </Card>

            <div className="flex justify-end gap-3 pb-10">
              <button
                type="button"
                className="rounded-xl border border-[#071d36] bg-white px-6 py-3 font-bold text-[#071d36] transition hover:bg-slate-50"
              >
                Guardar borrador
              </button>

              <button
                type="button"
                className="rounded-xl bg-[#071d36] px-6 py-3 font-bold text-white transition hover:bg-[#0d2b4e]"
              >
                Generar PDF
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 border-b border-slate-200 pb-3 text-xl font-bold uppercase text-[#071d36]">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        {children}
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  className = "",
}: {
  label: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-bold text-[#071d36]">
        {label}
      </label>

      <input
        type={type}
        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10"
      />
    </div>
  );
}

function Select({
  label,
  options,
  className = "",
}: {
  label: string;
  options: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-bold text-[#071d36]">
        {label}
      </label>

      <select className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10">
        <option value="">Seleccionar</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}