import Card from "../../ui/Card";
import Input from "../../ui/Input";
import { UseFormRegister } from "react-hook-form";
import { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
}

export default function Contacto({ register }: Props) {
  return (
    <Card title="Contacto" subtitle="Datos de contacto y observaciones.">
      <Input label="Celular" name="celular" type="tel" registration={register("celular")} required/>
      <Input
        label="Correo electrónico"
        name="correo"
        type="email"
        className="md:col-span-2"
        registration={register("correo", {
          setValueAs: (value) => (typeof value === "string" ? value.toLowerCase() : value),
        })}
      required/>
      <div className="md:col-span-4">
        <label htmlFor="observaciones" className="mb-2 block text-sm font-semibold text-[#071d36]">
          Observaciones
        </label>
        <textarea
          id="observaciones"
          {...register("observaciones")}
          className="min-h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10"
        />
      </div>
    </Card>
  );
}