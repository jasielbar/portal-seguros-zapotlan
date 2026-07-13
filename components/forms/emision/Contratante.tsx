import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import { UseFormRegister } from "react-hook-form";
import { FormData } from "./FormularioEmision";

interface Props {
  register: any;
  mayusculas: any;
  watch: any; // <- Asegúrate de que esta línea esté guardada aquí
}

export default function Contratante({ register, mayusculas }: Props) {
  return (
    <Card title="Datos del contratante" subtitle="Información de la persona física o moral contratante.">
      <Select label="Tipo de persona" name="tipoPersona" options={["Física", "Moral"]} registration={register("tipoPersona")} required/>
      <Input label="RFC" name="rfc" registration={mayusculas("rfc")} required/>
      <Input label="Apellidos" name="apellidos" registration={mayusculas("apellidos")} required/>
      <Input label="Nombre(s)" name="nombre" registration={mayusculas("nombre")} required/>
      <Input label="Fecha de nacimiento" name="fechaNacimiento" type="date" registration={register("fechaNacimiento")} required/>
      <Select label="Ocupación" name="ocupacion" options={["Profesionista", "Empleado", "Comerciante", "Empresario", "Estudiante", "Otro"]} registration={register("ocupacion")} required/>
      <Select label="Sexo" name="sexo" options={["Hombre", "Mujer"]} registration={register("sexo")} required/>
      <Select label="Estado civil" name="estadoCivil" options={["Soltero/a", "Casado/a", "Divorciado/a", "Viudo/a", "Unión libre"]} registration={register("estadoCivil")} />
      <Input
  label="CURP"
  name="curp"
  className="md:col-span-2"
  required
  maxLength={18}
  registration={register("curp", {
    required: "La CURP es obligatoria.",
    minLength: { value: 18, message: "La CURP debe contener exactamente 18 caracteres." },
    maxLength: { value: 18, message: "La CURP debe contener exactamente 18 caracteres." },
    pattern: {
      value: /^[A-Z0-9]{18}$/,
      message: "La CURP solo admite letras y números, sin espacios ni la letra Ñ.",
    },
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      e.target.value = e.target.value
        .toUpperCase()
        .replace(/\s/g, "")
        .replace(/Ñ/g, "")
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 18);
    },
  })}
/>
      <Select label="Actividad política" name="actividadPolitica" options={["No", "Sí"]} registration={register("actividadPolitica")} required/>
    </Card>
  );
}