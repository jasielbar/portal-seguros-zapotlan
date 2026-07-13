import Card from "../../ui/Card";
import Input from "../../ui/Input";
import { FormData } from "./FormularioEmision";

interface Props {
  mayusculas: any;
  opcional: any; // <- Asegúrate de que esta línea esté aquí escrita
}

export default function Vehiculo({ mayusculas, opcional }: Props) {
  return (
    <Card title="Datos del vehículo" subtitle="Características e identificación del vehículo asegurado.">
      <Input label="EMICAT / Llave del vehículo" name="llaveVehiculo" registration={mayusculas("llaveVehiculo")} required/>
      <Input label="Tipo" name="tipoVehiculo" registration={mayusculas("tipoVehiculo")} required/>
      <Input label="Marca" name="marca" registration={mayusculas("marca")} required/>
      <Input label="Modelo" name="modelo" registration={mayusculas("modelo")} required/>
      <Input label="Submarca" name="submarca" registration={mayusculas("submarca")} required/>
      <Input label="Versión / Transmisión" name="versionTransmision" className="md:col-span-2" registration={mayusculas("versionTransmision")} required/>
      <Input label="Color" name="color" registration={mayusculas("color")} required/>
      <Input 
  label="No. Serie / VIN" name="vin" className="md:col-span-2" required registration={mayusculas("vin", {
    minLength: { value: 17, message: "El VIN debe tener exactamente 17 caracteres" },
    maxLength: { value: 17, message: "El VIN debe tener exactamente 17 caracteres" },pattern: {
      value: /^[A-HJ-NPR-Z0-9]{17}$/,
      message: "El VIN debe ser de 17 caracteres alfanuméricos (no incluye I, O ni Q)"
    }
  })}
/>
      <Input label="No. de motor" name="motor" registration={mayusculas("motor")} />
      <Input label="Placas" name="placas" registration={mayusculas("placas")} />
    </Card>
  );
}