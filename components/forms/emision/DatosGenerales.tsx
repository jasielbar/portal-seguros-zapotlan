import type { UseFormRegister } from "react-hook-form";

import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import type { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
  mayusculas: (name: keyof FormData) => any;
  limites: {
    hoy: string;
    minimoInicioVigencia: string;
  };
}

export default function DatosGenerales({
  register,
  mayusculas,
  limites,
}: Props) {
  return (
    <Card
      title="Datos generales"
      subtitle="Información básica de la solicitud y vigencia."
    >
      <Input
        label="No. de cotización / Clave Tarifa"
        name="noCotizacion"
        registration={mayusculas("noCotizacion")}
        required
      />

      <Input
        label="Nombre del agente"
        name="nombreAgente"
        registration={mayusculas("nombreAgente")}
        required
      />

      <Input
        label="Clave de agente"
        name="claveAgente"
        registration={mayusculas("claveAgente")}
        required
      />

      <Input
        label="Oficina de servicio"
        name="oficinaServicio"
        registration={mayusculas("oficinaServicio")}
        required
      />

      <Select
        label="Forma de pago"
        name="formaPago"
        options={[
          "Anual",
          "Semestral",
          "Trimestral",
          "Mensual",
          "6 MSI",
          "12 MSI",
        ]}
        registration={register("formaPago")}
        required
      />

      <Input
        label="Inicio de vigencia"
        name="inicioVigencia"
        type="date"
        min={limites.minimoInicioVigencia}
        registration={register("inicioVigencia")}
        required
      />

      <Input
        label="Fecha de expiración"
        name="fechaExpiracion"
        type="date"
        readOnly
        registration={register("fechaExpiracion")}
      />

      <Input
        label="Póliza a renovar"
        name="polizaRenovar"
        registration={mayusculas("polizaRenovar")}
      />

      <Select
        label="Tamaño del PDF"
        name="tamanoPapel"
        options={["Letter", "Legal"]}
        registration={register("tamanoPapel")}
      />
    </Card>
  );
}