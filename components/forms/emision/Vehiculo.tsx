import Card from "../../ui/Card";
import Input from "../../ui/Input";

interface Props {
  register: any;
  mayusculas: any;
  opcional?: any;
}

export default function Vehiculo({
  register,
  mayusculas,
}: Props) {
  return (
    <Card
      title="Datos del vehículo"
      subtitle="Características e identificación del vehículo asegurado."
    >
      <Input
        label="EMICAT / Llave del vehículo"
        name="llaveVehiculo"
        registration={mayusculas("llaveVehiculo")}
        required
      />

      <Input
        label="Tipo"
        name="tipoVehiculo"
        registration={mayusculas("tipoVehiculo")}
        required
      />

      <Input
        label="Marca"
        name="marca"
        registration={mayusculas("marca")}
        required
      />

      <Input
        label="Modelo"
        name="modelo"
        registration={mayusculas("modelo")}
        required
      />

      <Input
        label="Submarca"
        name="submarca"
        registration={mayusculas("submarca")}
        required
      />

      <Input
        label="Versión / Transmisión"
        name="versionTransmision"
        className="md:col-span-2"
        registration={mayusculas("versionTransmision")}
        required
      />

      <Input
        label="Color"
        name="color"
        registration={mayusculas("color")}
        required
      />

      <Input
        label="No. Serie / VIN"
        name="vin"
        className="md:col-span-2"
        maxLength={17}
        required
        registration={register("vin", {
          required: "El VIN es obligatorio.",

          minLength: {
            value: 17,
            message: "El VIN debe contener exactamente 17 caracteres.",
          },

          maxLength: {
            value: 17,
            message: "El VIN debe contener exactamente 17 caracteres.",
          },

          pattern: {
            value: /^[A-HJ-NPR-Z0-9]{17}$/,
            message:
              "El VIN debe contener 17 caracteres alfanuméricos y no puede incluir I, O, Q ni Ñ.",
          },

          onChange: (
            event: React.ChangeEvent<HTMLInputElement>,
          ) => {
            event.target.value = event.target.value
              .toUpperCase()
              .replace(/\s/g, "")
              .replace(/[IOQÑ]/g, "")
              .replace(/[^A-Z0-9]/g, "")
              .slice(0, 17);
          },
        })}
      />

      <Input
        label="No. de motor"
        name="motor"
        registration={mayusculas("motor")}
      />

      <Input
        label="Placas"
        name="placas"
        registration={mayusculas("placas")}
      />
    </Card>
  );
}