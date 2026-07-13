import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import { UseFormRegister, UseFormSetValue } from "react-hook-form";
import { FormData } from "./FormularioEmision";
import { useCodigoPostal } from "./hooks/useCodigoPostal";

interface Props {
  register: any;
  mayusculas: any;
  opcional: any; // <- Asegúrate de que esta línea esté aquí escrita
  setValue: any;
  codigoPostalActual: string;
}

export default function Domicilio({ register, mayusculas, opcional, setValue, codigoPostalActual }: Props) {
  const { colonias, cargandoCP } = useCodigoPostal(codigoPostalActual, setValue);

  return (
    <Card title="Domicilio" subtitle="Domicilio fiscal o particular del contratante.">
      <div className="relative">
        <Input label="Código postal" name="codigoPostal" registration={register("codigoPostal")} />
        {cargandoCP && (
          <span className="absolute right-3 top-9 text-xs font-semibold text-slate-400 animate-pulse">
            Buscando...
          </span>
        )}
      </div>

      <Select label="Colonia" name="colonia" options={colonias} registration={register("colonia")} />
      <Input label="Dirección / Calle" name="direccion" className="md:col-span-2" registration={mayusculas("direccion")} required/>
      <Input label="Número exterior" name="numeroExterior" registration={mayusculas("numeroExterior")} required/>
      <Input label="Número interior" name="numeroInterior" registration={mayusculas("numeroInterior")} />
      <Input label="País" name="pais" readOnly registration={register("pais")} required/>
      <Input label="Estado" name="estado" registration={mayusculas("estado")} required/>
      <Input label="Municipio / Delegación" name="municipio" registration={mayusculas("municipio")} required/>
      <Input label="Ciudad / Población" name="ciudad" registration={mayusculas("ciudad")} required/>
      <Input label="País de nacimiento" name="paisNacimiento" registration={mayusculas("paisNacimiento")} required/>
      <Input label="Nacionalidad" name="nacionalidad" registration={mayusculas("nacionalidad")} required/>
    </Card>
  );
}